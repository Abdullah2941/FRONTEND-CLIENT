'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { apiRequest } from '../../services/api';
import { useApp } from '../../context/AppContext';

export default function ClientRegister() {
  const { loginUser } = useApp();
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', city: 'Karachi', role: 'client' });
  const [err, setErr] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    setSubmitting(true);
    try {
      const data = await apiRequest('/auth/register', { method: 'POST', body: JSON.stringify(form) });
      loginUser(data);
      router.push('/vehicles');
    } catch (error) {
      setErr(error.message || 'Your account could not be created. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-layout">
      <section className="auth-visual">
        <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1500&q=85" alt="Mountain landscape on a scenic group journey" />
        <div className="auth-visual-copy">
          <span className="auth-brand"><span className="brand-mark"><ShieldCheck size={20} /></span> SAWARI</span>
          <h2>Bring everyone along.</h2>
          <p>One account for the journeys that matter. Discover a better way to travel together.</p>
        </div>
      </section>
      <section className="auth-form-side">
        <div className="auth-form-wrap">
          <div className="auth-heading">
            <span className="eyebrow">Start your next journey</span>
            <h1>Create your account</h1>
            <p>Join SAWARI to explore vehicles and manage your bookings.</p>
          </div>
          <form onSubmit={submit} className="auth-fields">
            <div className="field">
              <label htmlFor="register-name">Full name</label>
              <input id="register-name" type="text" required autoComplete="name" placeholder="Your full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="field-control" />
            </div>
            <div className="field">
              <label htmlFor="register-phone">WhatsApp number</label>
              <input id="register-phone" type="tel" required autoComplete="tel" placeholder="+92 300 1234567" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="field-control" />
            </div>
            <div className="field">
              <label htmlFor="register-email">Email address</label>
              <input id="register-email" type="email" required autoComplete="email" placeholder="you@example.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="field-control" />
            </div>
            <div className="field">
              <label htmlFor="register-password">Password</label>
              <div className="password-wrap">
                <input id="register-password" type={showPassword ? 'text' : 'password'} required minLength="6" autoComplete="new-password" placeholder="At least 6 characters" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="field-control" />
                <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
              </div>
            </div>
            <div className="field">
              <label htmlFor="register-city">City</label>
              <select id="register-city" required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="field-control">
                <option>Karachi</option><option>Hyderabad</option><option>Sukkur</option><option>Other</option>
              </select>
            </div>
            {err && <p className="status-banner status-error" role="alert">{err}</p>}
            <button type="submit" className="button button-primary auth-submit" disabled={submitting}>{submitting ? 'Creating account…' : 'Create account'} {!submitting && <ArrowRight size={16} />}</button>
          </form>
          <p className="auth-note">Already have an account? <Link href="/login">Sign in</Link></p>
        </div>
      </section>
    </div>
  );
}
