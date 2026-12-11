'use client';
import { useEffect, useState } from 'react';
import { CalendarDays, CheckCircle2, CreditCard, MapPin, X } from 'lucide-react';

const purposes = ['Wedding', 'University Tour', 'Corporate Outing', 'Umrah/Ziyarat Transfer', 'Family Trip'];
const paymentMethods = ['Cash', 'Easypaisa', 'JazzCash', 'Raast'];
const today = new Date().toISOString().slice(0, 10);
const formatPrice = (value) => Number(value || 0).toLocaleString('en-PK');

export default function BookingModal({
  vehicle,
  initialDate = '',
  initialDestination = '',
  submitting = false,
  error = '',
  onClose,
  onConfirm,
}) {
  const [form, setForm] = useState({
    tripPurpose: 'Family Trip',
    pickupLocation: '',
    dropoffLocation: initialDestination,
    tripDate: initialDate,
    days: 1,
    paymentMethod: 'Cash',
  });
  const total = Number(vehicle?.pricePerDay || 0) * Number(form.days || 1);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape' && !submitting) onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onClose, submitting]);

  if (!vehicle) return null;

  const update = (key, value) => setForm((current) => ({ ...current, [key]: value }));

  return (
    <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget && !submitting) onClose(); }}>
      <section className="booking-modal" role="dialog" aria-modal="true" aria-labelledby="booking-modal-title">
        <div className="modal-header">
          <div>
            <span className="eyebrow">Plan your journey</span>
            <h2 id="booking-modal-title">Book this vehicle</h2>
          </div>
          <button type="button" className="modal-close" onClick={onClose} disabled={submitting} aria-label="Close booking">
            <X size={18} />
          </button>
        </div>

        <div className="modal-vehicle-summary">
          {vehicle.imageUrl && <img src={vehicle.imageUrl} alt={vehicle.title || 'Selected vehicle'} />}
          <div>
            <strong>{vehicle.title || 'Group vehicle'}</strong>
            <span>{vehicle.seats || '—'} seats · PKR {formatPrice(vehicle.pricePerDay)} per day</span>
          </div>
        </div>

        <form className="booking-form" onSubmit={(event) => { event.preventDefault(); onConfirm(form); }}>
          <div className="booking-form-grid">
            <div className="field">
              <label htmlFor="trip-purpose">Trip purpose</label>
              <select id="trip-purpose" className="field-control" value={form.tripPurpose} onChange={(event) => update('tripPurpose', event.target.value)}>
                {purposes.map((purpose) => <option key={purpose}>{purpose}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="trip-date">Travel date</label>
              <div className="input-icon-wrap">
                <CalendarDays size={16} aria-hidden="true" />
                <input id="trip-date" className="field-control" type="date" min={today} required value={form.tripDate} onChange={(event) => update('tripDate', event.target.value)} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="pickup-location">Pickup location</label>
              <div className="input-icon-wrap">
                <MapPin size={16} aria-hidden="true" />
                <input id="pickup-location" className="field-control" type="text" required autoComplete="street-address" placeholder="Area, city" value={form.pickupLocation} onChange={(event) => update('pickupLocation', event.target.value)} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="dropoff-location">Destination</label>
              <div className="input-icon-wrap">
                <MapPin size={16} aria-hidden="true" />
                <input id="dropoff-location" className="field-control" type="text" required placeholder="Where are you heading?" value={form.dropoffLocation} onChange={(event) => update('dropoffLocation', event.target.value)} />
              </div>
            </div>
            <div className="field">
              <label htmlFor="trip-days">Number of days</label>
              <input id="trip-days" className="field-control" type="number" min="1" required value={form.days} onChange={(event) => update('days', Math.max(1, Number(event.target.value) || 1))} />
            </div>
            <div className="field">
              <label htmlFor="payment-method">Payment method</label>
              <div className="input-icon-wrap">
                <CreditCard size={16} aria-hidden="true" />
                <select id="payment-method" className="field-control" value={form.paymentMethod} onChange={(event) => update('paymentMethod', event.target.value)}>
                  {paymentMethods.map((method) => <option key={method}>{method}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="booking-summary">
            <span>Estimated total <small>PKR {formatPrice(vehicle.pricePerDay)} × {form.days || 1} day(s)</small></span>
            <strong>PKR {formatPrice(total)}</strong>
          </div>
          {error && <p className="status-banner status-error" role="alert">{error}</p>}
          <div className="booking-actions">
            <button type="button" className="button button-secondary" onClick={onClose} disabled={submitting}>Cancel</button>
            <button type="submit" className="button button-primary" disabled={submitting}>
              <CheckCircle2 size={16} /> {submitting ? 'Confirming…' : 'Confirm booking'}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
