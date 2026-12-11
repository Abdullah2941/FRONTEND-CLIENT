'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowRight, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { apiRequest } from '../../services/api';
import { useApp } from '../../context/AppContext';

export default function ClientLogin() {
  const { loginUser } = useApp();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setErr('');
    setSubmitting(true);
    try {
      const data = await apiRequest('/auth/login', { method: 'POST', body: JSON.stringify({ email, password, expectedRole: 'client' }) });
      loginUser(data);
      router.push('/vehicles');
    } catch (error) {
      setErr(error.message || 'We could not sign you in. Please check your details and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-layout">
      <section className="auth-visual">
        <img src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1500&q=85" alt="Coach bus ready for a journey" />
        <div className="auth-visual-copy">
          <span className="auth-brand"><span className="brand-mark"><ShieldCheck size={20} /></span> SAWARI</span>
          <h2>Every good journey starts here.</h2>
          <p>Find your ride, keep your plans together and travel with confidence.</p>
        </div>
      </section>
      <section className="auth-form-side">
        <div className="auth-form-wrap">
          <div className="auth-heading">
            <span className="eyebrow">Welcome back</span>
            <h1>Sign in to SAWARI</h1>
            <p>Access your bookings and get ready for your next trip.</p>
          </div>
          <form onSubmit={submit} className="auth-fields">
            <div className="field">
              <label htmlFor="login-email">Email address</label>
              <input id="login-email" type="email" required autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="field-control" />
            </div>
            <div className="field">
              <label htmlFor="login-password">Password</label>
              <div className="password-wrap">
                <input id="login-password" type={showPassword ? 'text' : 'password'} required autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} className="field-control" />
                <button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
              </div>
            </div>
            {err && <p className="status-banner status-error" role="alert">{err}</p>}
            <button type="submit" className="button button-primary auth-submit" disabled={submitting}>{submitting ? 'Signing in…' : 'Sign in'} {!submitting && <ArrowRight size={16} />}</button>
          </form>
          <p className="auth-note">New to SAWARI? <Link href="/register">Create an account</Link></p>
        </div>
      </section>
    </div>
  );
}
