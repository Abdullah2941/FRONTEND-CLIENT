'use client';
import Link from 'next/link';
import { useState } from 'react';
import { apiRequest } from '../services/api';
import { ShieldCheck, CalendarCheck, MapPin, ArrowRight, Sparkles } from 'lucide-react';

export default function ClientHome() {
  const [seedMsg, setSeedMsg] = useState('');
  const handleSeed = async () => {
    try {
      const res = await apiRequest('/admin/seed', { method: 'POST' });
      setSeedMsg(res.message);
    } catch (e) { setSeedMsg(e.message); }
  };

  return (
    <div>
      <section className="bg-gradient-to-br from-emerald-950 via-slate-900 to-emerald-950 text-white py-20 px-4 text-center">
        <span className="text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-4 py-1.5 rounded-full">
          PAKISTAN-FIRST LAUNCH • KARACHI & SINDH
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold max-w-4xl mx-auto mt-6 mb-4">
          Find, Trust, Book & Track Group Vehicles Across Pakistan
        </h1>
        <p className="text-slate-300 max-w-2xl mx-auto mb-8">
          Book Sindh Excise verified Coasters, Hiace & Luxury Buses for weddings, university tours, corporate trips & Umrah transfers.
        </p>
        <div className="flex justify-center gap-4">
          <Link href="/vehicles" className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-7 py-3.5 rounded-xl flex items-center gap-2">
            Browse Verified Fleet <ArrowRight className="w-5 h-5" />
          </Link>
          <Link href="/bookings" className="bg-white/10 hover:bg-white/20 px-7 py-3.5 rounded-xl font-semibold">
            Track My Active Trip
          </Link>
        </div>
        <div className="mt-8">
          <button onClick={handleSeed} className="text-xs text-emerald-200 underline inline-flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5" /> Seed Demo Database (First-Time Setup)
          </button>
          {seedMsg && <p className="text-xs text-amber-300 mt-2">{seedMsg}</p>}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-14 grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <ShieldCheck className="w-8 h-8 text-emerald-600 mb-3" />
          <h3 className="font-bold text-lg">Sindh Excise Checked</h3>
          <p className="text-sm text-slate-600 mt-1">Owner CNIC, HTV license, and number plate verified before going live.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <CalendarCheck className="w-8 h-8 text-amber-600 mb-3" />
          <h3 className="font-bold text-lg">No Double-Booking</h3>
          <p className="text-sm text-slate-600 mt-1">Real-time calendar locks your wedding or tour date immediately.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border shadow-sm">
          <MapPin className="w-8 h-8 text-sky-600 mb-3" />
          <h3 className="font-bold text-lg">Live Trip GPS & Family Link</h3>
          <p className="text-sm text-slate-600 mt-1">Share live route tracking with your family during the entire journey.</p>
        </div>
      </section>
    </div>
  );
}
