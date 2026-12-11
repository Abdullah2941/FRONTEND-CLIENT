'use client';
import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, CheckCircle2, Clock3, MapPin, Share2, Star, TicketCheck, Wallet } from 'lucide-react';
import { apiRequest } from '../../services/api';
import { useApp } from '../../context/AppContext';

const formatPrice = (value) => Number(value || 0).toLocaleString('en-PK');
const normalizeStatus = (status) => String(status || '').toLowerCase().replace(/[_-]/g, ' ');
const isActive = (status) => ['pending', 'confirmed', 'accepted', 'approved', 'in progress', 'ongoing'].includes(normalizeStatus(status));
const hasCoordinates = (location) => (
  location?.lat !== null
  && location?.lat !== undefined
  && String(location.lat).trim() !== ''
  && location?.lng !== null
  && location?.lng !== undefined
  && String(location.lng).trim() !== ''
  && Number.isFinite(Number(location.lat))
  && Number.isFinite(Number(location.lng))
);

function formatDate(value) {
  if (!value) return 'Date to be confirmed';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('en-PK', { day: 'numeric', month: 'long', year: 'numeric' });
}

function BookingCard({ booking, onRate, saving, rating, review, setRating, setReview }) {
  const [shareMessage, setShareMessage] = useState('');
  const location = booking.liveLocation;
  const mapUrl = hasCoordinates(location)
    ? `https://www.openstreetmap.org/?mlat=${location.lat}&mlon=${location.lng}#map=15/${location.lat}/${location.lng}`
    : '';
  const status = normalizeStatus(booking.status);
  const statusClass = status === 'cancelled' || status === 'canceled' ? ' status-chip-cancelled' : status === 'pending' ? ' status-chip-pending' : '';

  const shareTrip = async () => {
    setShareMessage('');
    try {
      if (navigator.share) {
        await navigator.share({ title: `SAWARI trip: ${booking.vehicle?.title || 'vehicle'}`, url: mapUrl });
      } else {
        await navigator.clipboard.writeText(mapUrl);
        setShareMessage('Map link copied.');
      }
    } catch (error) {
      if (error.name !== 'AbortError') setShareMessage('Could not share the map link from this device.');
    }
  };

  return (
    <article className="booking-card">
      <div className="booking-card-top">
        <div className="booking-vehicle">
          {booking.vehicle?.imageUrl && <img src={booking.vehicle.imageUrl} alt={booking.vehicle.title || 'Booked vehicle'} />}
          <div>
            <span className={`status-chip${statusClass}`}>{booking.status || 'Status unavailable'}</span>
            {booking.tripStartCode && <span className="otp-pill">Start OTP: {booking.tripStartCode}</span>}
            <h3>{booking.vehicle?.title || 'Booked vehicle'}{booking.vehicle?.plateNumber ? ` · ${booking.vehicle.plateNumber}` : ''}</h3>
            <p><CalendarDays size={13} /> {formatDate(booking.tripDate)}{booking.days ? ` · ${booking.days} day${Number(booking.days) === 1 ? '' : 's'}` : ''}</p>
          </div>
        </div>
        <div className="booking-amount">
          <strong>PKR {formatPrice(booking.totalAmount)}</strong>
          <span>{booking.paymentMethod || 'Payment method unavailable'} · {booking.paymentStatus || 'Payment status unavailable'}</span>
        </div>
      </div>

      <div className="trip-route">
        <MapPin size={16} aria-hidden="true" />
        <span>{booking.pickupLocation || 'Pickup not provided'} <b aria-hidden="true">→</b> {booking.dropoffLocation || 'Destination not provided'}</span>
      </div>

      <section className="tracking-panel" aria-label="Trip tracking">
        <div className="tracking-info">
          <strong><MapPin size={14} /> Trip tracking</strong>
          {hasCoordinates(location)
            ? <span>GPS {Number(location.lat).toFixed(5)}, {Number(location.lng).toFixed(5)}{location.heading ? ` · Heading ${location.heading}` : ''}</span>
            : <span>Live coordinates have not been shared for this trip yet.</span>}
        </div>
        {mapUrl && (
          <div className="tracking-actions">
            <a className="tracking-link" href={mapUrl} target="_blank" rel="noreferrer"><MapPin size={14} /> Open map</a>
            <button type="button" className="tracking-link" onClick={shareTrip}><Share2 size={14} /> Share trip</button>
          </div>
        )}
        {shareMessage && <span className="tracking-message" role="status">{shareMessage}</span>}
      </section>

      {status === 'completed' && !booking.rating && (
        <form className="rating-form" onSubmit={(event) => { event.preventDefault(); onRate(booking._id); }}>
          <label className="sr-only" htmlFor={`rating-${booking._id}`}>Rate your trip</label>
          <select id={`rating-${booking._id}`} value={rating[booking._id] || '5'} onChange={(event) => setRating((current) => ({ ...current, [booking._id]: event.target.value }))}>
            {[5, 4, 3, 2, 1].map((score) => <option key={score} value={score}>{score} {score === 1 ? 'star' : 'stars'}</option>)}
          </select>
          <label className="sr-only" htmlFor={`review-${booking._id}`}>Review your trip</label>
          <input id={`review-${booking._id}`} type="text" maxLength="500" placeholder="Share a few words about your trip" value={review[booking._id] || ''} onChange={(event) => setReview((current) => ({ ...current, [booking._id]: event.target.value }))} />
          <button type="submit" className="button button-primary rating-submit" disabled={saving === booking._id}>{saving === booking._id ? 'Sending…' : 'Submit review'}</button>
        </form>
      )}
      {booking.rating && <p className="rating-done"><Star size={15} fill="currentColor" /> Your trip rating: {booking.rating}/5{booking.review ? ` · “${booking.review}”` : ''}</p>}
    </article>
  );
}

export default function ClientBookingsPage() {
  const { user } = useApp();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [rating, setRating] = useState({});
  const [review, setReview] = useState({});
  const [saving, setSaving] = useState('');
  const [rateError, setRateError] = useState('');

  const loadBookings = () => apiRequest('/bookings').then(setBookings);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return undefined;
    }
    let active = true;
    setLoading(true);
    setError('');
    apiRequest('/bookings')
      .then((result) => { if (active) setBookings(result); })
      .catch((requestError) => { if (active) setError(requestError.message || 'Your bookings could not be loaded. Please try again.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [user]);

  const stats = useMemo(() => ({
    total: bookings.length,
    active: bookings.filter((booking) => isActive(booking.status)).length,
    completed: bookings.filter((booking) => normalizeStatus(booking.status) === 'completed').length,
    cancelled: bookings.filter((booking) => ['cancelled', 'canceled'].includes(normalizeStatus(booking.status))).length,
  }), [bookings]);

  const submitRating = async (id) => {
    setSaving(id);
    setRateError('');
    try {
      await apiRequest(`/bookings/${id}/rate`, {
        method: 'PUT',
        body: JSON.stringify({ rating: Number(rating[id] || 5), review: review[id]?.trim() || 'Great Sawari trip!' }),
      });
      await loadBookings();
    } catch (requestError) {
      setRateError(requestError.message || 'Your review could not be submitted. Please try again.');
    } finally {
      setSaving('');
    }
  };

  if (!user) {
    return (
      <section className="container login-prompt">
        <span className="feature-icon"><TicketCheck size={22} /></span>
        <h1>Keep your journeys close.</h1>
        <p>Sign in to see your bookings, trip details and available tracking updates.</p>
        <Link href="/login" className="button button-primary">Log in to your account</Link>
      </section>
    );
  }

  return (
    <section className="bookings-page">
      <div className="container">
        <header className="welcome-panel">
          <div>
            <span className="eyebrow">Your travel dashboard</span>
            <h1>Welcome back, {user.name || user.user?.name || 'traveller'}.</h1>
            <p>Your plans, booking details and shared trip locations in one place.</p>
          </div>
          <Link href="/vehicles" className="button button-light">Find a vehicle</Link>
        </header>

        <div className="stats-grid" aria-label="Booking statistics">
          <article className="stat-card"><span className="stat-icon"><TicketCheck size={18} /></span><div><strong>{stats.total}</strong><span>Total bookings</span></div></article>
          <article className="stat-card"><span className="stat-icon"><Clock3 size={18} /></span><div><strong>{stats.active}</strong><span>Active trips</span></div></article>
          <article className="stat-card"><span className="stat-icon"><CheckCircle2 size={18} /></span><div><strong>{stats.completed}</strong><span>Completed trips</span></div></article>
          <article className="stat-card"><span className="stat-icon"><Wallet size={18} /></span><div><strong>{stats.cancelled}</strong><span>Cancelled trips</span></div></article>
        </div>

        <div className="bookings-section-heading">
          <div><h2>Your bookings</h2><p>Review trip details and follow location updates when they are available.</p></div>
          <Link href="/vehicles" className="text-link">Explore vehicles</Link>
        </div>
        {error && <p role="alert" className="status-banner status-error">{error}</p>}
        {rateError && <p role="alert" className="status-banner status-error">{rateError}</p>}
        {loading ? (
          <div className="bookings-list"><div className="skeleton-card" /><div className="skeleton-card" /></div>
        ) : bookings.length ? (
          <div className="bookings-list">
            {bookings.map((booking) => (
              <BookingCard
                key={booking._id}
                booking={booking}
                onRate={submitRating}
                saving={saving}
                rating={rating}
                review={review}
                setRating={setRating}
                setReview={setReview}
              />
            ))}
          </div>
        ) : !error ? (
          <div className="empty-state"><h2>No bookings yet</h2><p>Your next group trip is just around the corner.</p><Link href="/vehicles" className="button button-primary">Explore vehicles</Link></div>
        ) : null}
      </div>
    </section>
  );
}
