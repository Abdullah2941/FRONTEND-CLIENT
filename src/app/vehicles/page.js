'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { apiRequest } from '../../services/api';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, Users, Snowflake, Volume2, Star, CheckCircle } from 'lucide-react';

export default function ClientVehiclesPage() {
  const { user } = useApp();
  const router = useRouter();
  const [vehicles, setVehicles] = useState([]);
  const [category, setCategory] = useState('All');
  const [city, setCity] = useState('All');
  const [date, setDate] = useState('');
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ tripPurpose: 'Wedding', pickupLocation: '', dropoffLocation: '', tripDate: '', days: 1, paymentMethod: 'Cash' });
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    const params = new URLSearchParams();
    if (category !== 'All') params.append('category', category);
    if (city !== 'All') params.append('city', city);
    if (date) params.append('date', date);
    apiRequest(`/vehicles?${params.toString()}`).then(setVehicles).catch(console.error);
  }, [category, city, date]);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!user) return router.push('/login');
    try {
      await apiRequest('/bookings', { method: 'POST', body: JSON.stringify({ vehicleId: selected._id, ...form }) });
      setStatusMsg('Booking Confirmed! Redirecting to My Trips...');
      setTimeout(() => router.push('/bookings'), 1000);
    } catch (err) { setStatusMsg(err.message); }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6">Verified Fleet Across Karachi & Sindh</h1>
      <div className="bg-white p-4 rounded-2xl border mb-8 grid sm:grid-cols-3 gap-4">
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="border rounded-lg px-3 py-2 text-sm">
          <option value="All">All Vehicles</option>
          <option value="Coaster">Coaster</option>
          <option value="Hiace">Hiace</option>
          <option value="Bus">Luxury Bus</option>
        </select>
        <select value={city} onChange={(e) => setCity(e.target.value)} className="border rounded-lg px-3 py-2 text-sm">
          <option value="All">All Sindh</option>
          <option value="Karachi">Karachi</option>
          <option value="Hyderabad">Hyderabad</option>
          <option value="Sukkur">Sukkur</option>
        </select>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="border rounded-lg px-3 py-2 text-sm" />
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {vehicles.map((v) => (
          <div key={v._id} className="bg-white rounded-2xl border overflow-hidden shadow-sm flex flex-col">
            <div className="relative h-48">
              <img src={v.imageUrl} alt={v.title} className="w-full h-full object-cover" />
              <span className="absolute top-3 left-3 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Verified
              </span>
              <span className="absolute top-3 right-3 bg-slate-900 text-white text-xs font-mono px-2.5 py-1 rounded">{v.plateNumber}</span>
            </div>
            <div className="p-5 flex-grow flex flex-col justify-between">
              <div>
                <div className="flex justify-between">
                  <h3 className="font-bold text-lg">{v.title}</h3>
                  <span className="text-xs font-bold bg-amber-100 text-amber-800 px-2 py-1 rounded flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-500" /> {v.rating}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">Owner: {v.owner?.name} • {v.completedTrips} trips</p>
                <div className="flex gap-2 mt-3 text-xs">
                  <span className="bg-slate-100 px-2 py-1 rounded flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {v.seats}</span>
                  {v.hasAC && <span className="bg-sky-50 text-sky-700 px-2 py-1 rounded flex items-center gap-1"><Snowflake className="w-3.5 h-3.5" /> AC</span>}
                  {v.hasSoundSystem && <span className="bg-purple-50 text-purple-700 px-2 py-1 rounded flex items-center gap-1"><Volume2 className="w-3.5 h-3.5" /> Sound</span>}
                </div>
              </div>
              <div className="mt-5 pt-4 border-t flex justify-between items-center">
                <span className="text-xl font-extrabold text-emerald-700">PKR {v.pricePerDay.toLocaleString()}/day</span>
                <button onClick={() => { setSelected(v); setForm({ ...form, tripDate: date || '' }); }} className="bg-emerald-600 text-white text-sm font-bold px-4 py-2 rounded-xl">
                  Book Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <form onSubmit={handleBook} className="bg-white rounded-2xl max-w-md w-full p-6 space-y-3">
            <h2 className="text-xl font-bold">Book {selected.title}</h2>
            <select value={form.tripPurpose} onChange={(e) => setForm({ ...form, tripPurpose: e.target.value })} className="w-full border rounded-lg p-2 text-sm">
              <option>Wedding</option><option>University Tour</option><option>Corporate Outing</option><option>Umrah/Ziyarat Transfer</option><option>Family Trip</option>
            </select>
            <input type="date" required value={form.tripDate} onChange={(e) => setForm({ ...form, tripDate: e.target.value })} className="w-full border rounded-lg p-2 text-sm" />
            <input type="text" required placeholder="Pickup Location (e.g. Clifton, Karachi)" value={form.pickupLocation} onChange={(e) => setForm({ ...form, pickupLocation: e.target.value })} className="w-full border rounded-lg p-2 text-sm" />
            <input type="text" required placeholder="Dropoff / Destination" value={form.dropoffLocation} onChange={(e) => setForm({ ...form, dropoffLocation: e.target.value })} className="w-full border rounded-lg p-2 text-sm" />
            <div className="grid grid-cols-2 gap-2">
              <input type="number" min="1" value={form.days} onChange={(e) => setForm({ ...form, days: e.target.value })} className="border rounded-lg p-2 text-sm" />
              <select value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })} className="border rounded-lg p-2 text-sm">
                <option>Cash</option><option>Easypaisa</option><option>JazzCash</option><option>Raast</option>
              </select>
            </div>
            {statusMsg && <p className="text-xs font-bold text-emerald-700">{statusMsg}</p>}
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setSelected(null)} className="px-4 py-2 text-sm">Cancel</button>
              <button type="submit" className="bg-emerald-600 text-white text-sm font-bold px-4 py-2 rounded-lg flex items-center gap-1">
                <CheckCircle className="w-4 h-4" /> Confirm Booking
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
