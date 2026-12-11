'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

export default function SearchPanel() {
  const router = useRouter();
  const [form, setForm] = useState({ city: '', destination: '', date: '', category: '', seats: '' });

  const submit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (form.city) params.set('city', form.city);
    if (form.destination.trim()) params.set('destination', form.destination.trim());
    if (form.date) params.set('date', form.date);
    if (form.category) params.set('category', form.category);
    if (form.seats) params.set('seats', form.seats);
    router.push(`/vehicles${params.size ? `?${params.toString()}` : ''}`);
  };

  return (
    <form className="search-panel" onSubmit={submit}>
      <h2 className="search-panel-heading">Find the right ride for your next journey</h2>
      <div className="search-grid">
        <div className="field">
          <label htmlFor="search-city">Pickup city</label>
          <select id="search-city" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="field-control">
            <option value="">All available cities</option><option>Karachi</option><option>Hyderabad</option><option>Sukkur</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="search-destination">Destination</label>
          <input id="search-destination" value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })} className="field-control" placeholder="Where to?" />
        </div>
        <div className="field">
          <label htmlFor="search-date">Travel date</label>
          <input id="search-date" type="date" min={new Date().toISOString().slice(0, 10)} value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="field-control" />
        </div>
        <div className="field">
          <label htmlFor="search-category">Vehicle type</label>
          <select id="search-category" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="field-control">
            <option value="">Any vehicle</option><option>Coaster</option><option>Hiace</option><option>Bus</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="search-seats">Passengers</label>
          <select id="search-seats" value={form.seats} onChange={(e) => setForm({ ...form, seats: e.target.value })} className="field-control">
            <option value="">Any capacity</option><option value="10">10+ passengers</option><option value="15">15+ passengers</option><option value="25">25+ passengers</option><option value="40">40+ passengers</option>
          </select>
        </div>
        <button type="submit" className="button button-primary search-submit"><Search size={16} /> Search</button>
      </div>
    </form>
  );
}
