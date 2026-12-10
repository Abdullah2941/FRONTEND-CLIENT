'use client';
import { useState, useEffect } from 'react';
import { apiRequest } from '../../services/api';
import { useApp } from '../../context/AppContext';
import { MapPin, Share2, Star } from 'lucide-react';

export default function ClientBookingsPage() {
  const { user } = useApp();
  const [bookings, setBookings] = useState([]);
  const [rating, setRating] = useState({});

  const load = () => apiRequest('/bookings').then(setBookings).catch(console.error);
  useEffect(() => { if (user) load(); }, [user]);

  const submitRating = async (id) => {
    await apiRequest(`/bookings/${id}/rate`, { method: 'PUT', body: JSON.stringify({ rating: rating[id] || 5, review: 'Great Sawari trip!' }) });
    load();
  };

  if (!user) return <div className="p-10 text-center">Please login as Client to view your trips.</div>;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-5">
      <h1 className="text-3xl font-bold">My Booked Trips & Live Tracking</h1>
      {bookings.map((b) => (
        <div key={b._id} className="bg-white p-6 rounded-2xl border shadow-sm space-y-3">
          <div className="flex justify-between items-start">
            <div>
              <span className="text-xs font-bold uppercase bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-full">{b.status}</span>
              <span className="ml-2 text-xs font-bold bg-amber-100 text-amber-900 px-2.5 py-1 rounded">Start OTP: {b.tripStartCode}</span>
              <h3 className="text-xl font-bold mt-2">{b.vehicle?.title} ({b.vehicle?.plateNumber})</h3>
              <p className="text-sm text-slate-600">{b.pickupLocation} → {b.dropoffLocation} • {b.tripDate}</p>
            </div>
            <div className="text-right">
              <p className="text-xl font-extrabold">PKR {b.totalAmount.toLocaleString()}</p>
              <p className="text-xs text-slate-500">{b.paymentMethod} ({b.paymentStatus})</p>
            </div>
          </div>

          <div className="bg-sky-50 p-4 rounded-xl flex flex-wrap justify-between items-center gap-2 text-xs">
            <span className="flex items-center gap-1 font-semibold text-sky-900">
              <MapPin className="w-4 h-4 text-sky-600" /> Live GPS: {b.liveLocation?.lat}, {b.liveLocation?.lng} ({b.liveLocation?.heading})
            </span>
            <a href={`https://www.openstreetmap.org/?mlat=${b.liveLocation?.lat}&mlon=${b.liveLocation?.lng}#map=15/${b.liveLocation?.lat}/${b.liveLocation?.lng}`} target="_blank" rel="noreferrer" className="font-bold text-sky-700 underline flex items-center gap-1">
              <Share2 className="w-3.5 h-3.5" /> Open Live Map / Share with Family
            </a>
          </div>

          {b.status === 'completed' && !b.rating && (
            <div className="flex items-center gap-2 pt-2">
              <select value={rating[b._id] || 5} onChange={(e) => setRating({ ...rating, [b._id]: e.target.value })} className="border rounded px-2 py-1 text-xs">
                <option value="5">5 ★</option><option value="4">4 ★</option><option value="3">3 ★</option>
              </select>
              <button onClick={() => submitRating(b._id)} className="bg-amber-500 text-white text-xs font-bold px-3 py-1.5 rounded">Submit Trip Rating</button>
            </div>
          )}
          {b.rating && <p className="text-xs font-bold text-amber-600 flex items-center gap-1"><Star className="w-4 h-4 fill-amber-500" /> Rated {b.rating}/5</p>}
        </div>
      ))}
    </div>
  );
}
