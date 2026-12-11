'use client';
import { CheckCircle2, Snowflake, Star, Users, Volume2 } from 'lucide-react';

const formatPrice = (price) => Number(price || 0).toLocaleString('en-PK');

export default function VehicleCard({ vehicle, onBook }) {
  return (
    <article className="vehicle-card">
      <div className="vehicle-photo">
        {vehicle.imageUrl && <img src={vehicle.imageUrl} alt={vehicle.title || 'Vehicle'} loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none'; }} />}
        <span className="vehicle-badge"><CheckCircle2 size={13} /> Verified</span>
        {vehicle.plateNumber && <span className="vehicle-plate">{vehicle.plateNumber}</span>}
      </div>
      <div className="vehicle-body">
        <div>
          <div className="vehicle-title-row">
            <h3 className="vehicle-title">{vehicle.title || 'Group vehicle'}</h3>
            <span className="rating-pill"><Star size={12} fill="currentColor" /> {Number(vehicle.rating || 0).toFixed(1)}</span>
          </div>
          <p className="vehicle-owner">Owner: {vehicle.owner?.name || 'Verified vehicle owner'}{vehicle.completedTrips ? ` · ${vehicle.completedTrips} trips` : ''}</p>
          <div className="vehicle-features">
            <span className="vehicle-tag"><Users size={13} /> {vehicle.seats || '—'} seats</span>
            <span className={`vehicle-tag${vehicle.hasAC ? ' vehicle-tag-ac' : ' vehicle-tag-muted'}`}><Snowflake size={13} /> {vehicle.hasAC ? 'Air conditioning' : 'No AC'}</span>
            <span className={`vehicle-tag${vehicle.hasSoundSystem ? ' vehicle-tag-sound' : ' vehicle-tag-muted'}`}><Volume2 size={13} /> {vehicle.hasSoundSystem ? 'Sound system' : 'No sound system'}</span>
          </div>
        </div>
        <div className="vehicle-bottom">
          <span className="vehicle-price">PKR {formatPrice(vehicle.pricePerDay)}<small> / day</small></span>
          <button type="button" onClick={() => onBook(vehicle)} className="button button-primary vehicle-book-button">Book now</button>
        </div>
      </div>
    </article>
  );
}
