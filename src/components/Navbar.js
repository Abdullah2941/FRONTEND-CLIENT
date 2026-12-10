'use client';
import Link from 'next/link';
import { useApp } from '../context/AppContext';
import { Bus, Globe, LogOut, ShieldCheck } from 'lucide-react';

export default function Navbar() {
  const { user, logoutUser, lang, toggleLang } = useApp();
  return (
    <nav className="bg-emerald-950 text-white sticky top-0 z-50 border-b border-emerald-900 shadow">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="bg-emerald-500 p-2 rounded-lg text-slate-950"><Bus className="w-5 h-5" /></div>
          <div>
            <span className="font-bold text-lg">Sawari</span>
            <span className="ml-2 text-[11px] bg-emerald-800 text-emerald-200 px-2 py-0.5 rounded-full">Client Booking Portal</span>
          </div>
        </Link>
        <div className="flex items-center gap-4 text-sm font-medium">
          <Link href="/" className="hover:text-emerald-300">Home</Link>
          <Link href="/vehicles" className="hover:text-emerald-300">Verified Fleet</Link>
          {user && <Link href="/bookings" className="hover:text-emerald-300">My Trips & GPS</Link>}
          <a href="https://frontend-owner-zeta.vercel.app" target="_blank" rel="noreferrer" className="hidden md:inline text-xs text-amber-300 hover:underline">Owner Portal ↗</a>
          <a href="https://front-end-admin-msjg.vercel.app" target="_blank" rel="noreferrer" className="hidden md:inline text-xs text-rose-300 hover:underline">Admin ↗</a>
          <button onClick={toggleLang} className="flex items-center gap-1 text-xs bg-emerald-900 px-3 py-1.5 rounded-lg">
            <Globe className="w-3.5 h-3.5" /> {lang === 'en' ? 'اردو' : 'EN'}
          </button>
          {user ? (
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold flex items-center gap-1">{user.name} <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /></span>
              <button onClick={logoutUser} className="bg-rose-600 p-1.5 rounded-lg"><LogOut className="w-4 h-4" /></button>
            </div>
          ) : (
            <div className="flex gap-2">
              <Link href="/login" className="px-3 py-1.5 text-xs border border-emerald-700 rounded-lg">Login</Link>
              <Link href="/register" className="px-3 py-1.5 text-xs bg-emerald-500 text-slate-950 font-bold rounded-lg">Sign Up</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
