'use client';
import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowDownUp, CalendarDays, MapPin, RotateCcw, SlidersHorizontal, Users } from 'lucide-react';
import { apiRequest } from '../../services/api';
import { useApp } from '../../context/AppContext';
import BookingModal from '../../components/BookingModal';
import VehicleCard from '../../components/VehicleCard';

const categories = ['All', 'Coaster', 'Hiace', 'Bus'];
const cities = ['All', 'Karachi', 'Hyderabad', 'Sukkur'];

export default function ClientVehiclesPage() {
  const { user } = useApp();
  const router = useRouter();
  const [vehicles, setVehicles] = useState([]);
  const [category, setCategory] = useState('All');
  const [city, setCity] = useState('All');
  const [date, setDate] = useState('');
  const [destination, setDestination] = useState('');
  const [minimumSeats, setMinimumSeats] = useState('');
  const [sort, setSort] = useState('recommended');
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selected, setSelected] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setCategory(categories.includes(params.get('category')) ? params.get('category') : 'All');
    setCity(cities.includes(params.get('city')) ? params.get('city') : 'All');
    setDate(params.get('date') || '');
    setDestination(params.get('destination') || '');
    setMinimumSeats(params.get('seats') || '');
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return undefined;
    let active = true;
    const params = new URLSearchParams();
    if (category !== 'All') params.set('category', category);
    if (city !== 'All') params.set('city', city);
    if (date) params.set('date', date);

    setLoading(true);
    setError('');
    apiRequest(`/vehicles${params.size ? `?${params.toString()}` : ''}`)
      .then((result) => {
        if (!active) return;
        setVehicles(result);
        const vehicleId = new URLSearchParams(window.location.search).get('vehicleId');
        if (vehicleId) {
          const target = result.find((vehicle) => vehicle._id === vehicleId);
          if (target) setSelected(target);
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.message || 'Vehicles could not be loaded. Please try again.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [category, city, date, ready]);

  const visibleVehicles = useMemo(() => {
    const matching = vehicles.filter((vehicle) => !minimumSeats || Number(vehicle.seats || 0) >= Number(minimumSeats));
    if (sort === 'price-low') return [...matching].sort((a, b) => Number(a.pricePerDay || 0) - Number(b.pricePerDay || 0));
    if (sort === 'price-high') return [...matching].sort((a, b) => Number(b.pricePerDay || 0) - Number(a.pricePerDay || 0));
    if (sort === 'rating') return [...matching].sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
    return matching;
  }, [vehicles, minimumSeats, sort]);

  const clearFilters = () => {
    setCategory('All');
    setCity('All');
    setDate('');
    setDestination('');
    setMinimumSeats('');
    setSort('recommended');
    router.replace('/vehicles');
  };

  const openBooking = (vehicle) => {
    if (!user) {
      setSelected(vehicle);
      setBookingError('');
      return;
    }
    setBookingError('');
    setSelected(vehicle);
  };

  const submitBooking = async (form) => {
    if (!user) {
      router.push('/login');
      return;
    }
    setSubmitting(true);
    setBookingError('');
    try {
      await apiRequest('/bookings', {
        method: 'POST',
        body: JSON.stringify({ vehicleId: selected._id, ...form }),
      });
      router.push('/bookings');
    } catch (requestError) {
      setBookingError(requestError.message || 'Your booking could not be confirmed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const today = new Date().toISOString().slice(0, 10);

  return (
    <>
      <section className="listing-page">
        <div className="container">
          <div className="page-heading-row">
            <div>
              <span className="eyebrow">The SAWARI collection</span>
              <h1 className="section-title">Find your perfect ride.</h1>
              <p className="section-copy">Browse verified group vehicles, compare the details and book for the journey ahead.</p>
            </div>
            <div className="listing-trust"><span>✓</span> Verified owners · Clear daily rates</div>
          </div>

          <div className="listing-layout">
            <aside className="filters-panel" aria-label="Vehicle filters">
              <div className="filters-heading">
                <h2><SlidersHorizontal size={16} /> Refine your search</h2>
                <button type="button" className="filter-reset" onClick={clearFilters} aria-label="Clear all filters"><RotateCcw size={14} /></button>
              </div>
              <div className="filter-group">
                <label className="filter-label" htmlFor="filter-category">Vehicle category</label>
                <select id="filter-category" className="field-control" value={category} onChange={(event) => setCategory(event.target.value)}>
                  <option value="All">All vehicles</option>
                  <option value="Coaster">Coaster</option>
                  <option value="Hiace">Hiace</option>
                  <option value="Bus">Luxury bus</option>
                </select>
              </div>
              <div className="filter-group">
                <label className="filter-label" htmlFor="filter-city"><MapPin size={13} /> Pickup city</label>
                <select id="filter-city" className="field-control" value={city} onChange={(event) => setCity(event.target.value)}>
                  {cities.map((item) => <option key={item} value={item}>{item === 'All' ? 'All available cities' : item}</option>)}
                </select>
              </div>
              <div className="filter-group">
                <label className="filter-label" htmlFor="filter-date"><CalendarDays size={13} /> Travel date</label>
                <input id="filter-date" className="field-control" type="date" min={today} value={date} onChange={(event) => setDate(event.target.value)} />
              </div>
              <div className="filter-group">
                <label className="filter-label" htmlFor="filter-seats"><Users size={13} /> Passenger capacity</label>
                <select id="filter-seats" className="field-control" value={minimumSeats} onChange={(event) => setMinimumSeats(event.target.value)}>
                  <option value="">Any capacity</option>
                  <option value="10">10+ passengers</option>
                  <option value="15">15+ passengers</option>
                  <option value="25">25+ passengers</option>
                  <option value="40">40+ passengers</option>
                </select>
              </div>
              <div className="filter-group">
                <label className="filter-label" htmlFor="filter-destination">Destination</label>
                <input id="filter-destination" className="field-control" type="text" placeholder="Your trip destination" value={destination} onChange={(event) => setDestination(event.target.value)} />
                <span className="filter-hint">Used to prefill your booking details.</span>
              </div>
            </aside>

            <div className="listing-results">
              <div className="filter-results-head">
                <p>{loading ? 'Finding available vehicles…' : `${visibleVehicles.length} ${visibleVehicles.length === 1 ? 'vehicle' : 'vehicles'} to explore`}</p>
                <label className="sort-control"><ArrowDownUp size={14} /><span className="sr-only">Sort vehicles</span>
                  <select className="sort-select" value={sort} onChange={(event) => setSort(event.target.value)}>
                    <option value="recommended">Recommended</option>
                    <option value="price-low">Price: low to high</option>
                    <option value="price-high">Price: high to low</option>
                    <option value="rating">Highest rated</option>
                  </select>
                </label>
              </div>

              {error && <p role="alert" className="status-banner status-error">{error}</p>}
              {loading ? (
                <div className="loading-grid">{[1, 2].map((item) => <div key={item} className="skeleton-card" />)}</div>
              ) : visibleVehicles.length ? (
                <div className="vehicle-grid listing-vehicle-grid">
                  {visibleVehicles.map((vehicle) => <VehicleCard key={vehicle._id} vehicle={vehicle} onBook={openBooking} />)}
                </div>
              ) : !error ? (
                <div className="empty-state">
                  <h2>No vehicles match your search</h2>
                  <p>Try a different city, date or passenger capacity.</p>
                  <button type="button" className="button button-primary" onClick={clearFilters}>Clear filters</button>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {selected && (
        <BookingModal
          vehicle={selected}
          initialDate={date}
          initialDestination={destination}
          submitting={submitting}
          error={bookingError}
          onClose={() => { setSelected(null); setBookingError(''); }}
          onConfirm={submitBooking}
        />
      )}
    </>
  );
}
