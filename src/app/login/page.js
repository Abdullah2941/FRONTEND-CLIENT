'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { apiRequest } from '../../services/api';
import { useApp } from '../../context/AppContext';

export default function ClientLogin() {
  const { loginUser } = useApp();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    try {
      const data = await apiRequest('/auth/login', { method: 'POST', body: JSON.stringify({ email, password, expectedRole: 'client' }) });
      loginUser(data);
      router.push('/vehicles');
    } catch (error) { setErr(error.message); }
  };

  return (
    <div className="max-w-md mx-auto my-16 bg-white p-8 rounded-2xl border shadow-sm">
      <h1 className="text-2xl font-bold mb-1">Client Login</h1>
      <p className="text-xs text-slate-500 mb-6">Sign in to book verified group vehicles (e.g., client@sawari.pk / Password123)</p>
      <form onSubmit={submit} className="space-y-4">
        <input type="email" required placeholder="Client Email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded-xl p-3 text-sm" />
        <input type="password" required placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded-xl p-3 text-sm" />
        {err && <p className="text-xs text-rose-600 font-bold">{err}</p>}
        <button type="submit" className="w-full bg-emerald-600 text-white font-bold py-3 rounded-xl">Login as Client</button>
      </form>
      <p className="text-xs text-center mt-4">No account? <Link href="/register" className="text-emerald-700 font-bold underline">Register as Client</Link></p>
    </div>
  );
}
