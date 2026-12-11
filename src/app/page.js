'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { ArrowRight, CalendarCheck2, CheckCircle2, Compass, MapPinned, ShieldCheck, Sparkles } from 'lucide-react';
import { apiRequest } from '../services/api';
import FeatureCard from '../components/FeatureCard';
import SearchPanel from '../components/SearchPanel';
import VehicleCard from '../components/VehicleCard';

export default function ClientHome() {
  const router = useRouter();
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [vehicleError, setVehicleError] = useState('');
  const [seedMsg, setSeedMsg] = useState('');
  const [seedError, setSeedError] = useState(false);
  const [seeding, setSeeding] = useState(false);

  useEffect(() => {
    apiRequest('/vehicles')
      .then(setVehicles)
      .catch((error) => setVehicleError(error.message || 'Vehicles could not be loaded. Please try again.'))
      .finally(() => setLoading(false));
  }, []);

  const handleSeed = async () => {
    setSeeding(true);
    setSeedMsg('');
    setSeedError(false);
    try {
      const response = await apiRequest('/admin/seed', { method: 'POST' });
      setSeedMsg(response.message || 'Database setup completed.');
      const refreshed = await apiRequest('/vehicles');
      setVehicles(refreshed);
    } catch (error) {
      setSeedError(true);
      setSeedMsg(error.message || 'Database setup failed. Please try again.');
    } finally {
      setSeeding(false);
    }
  };

  const featured = vehicles.slice(0, 3);

  return (
    <>
      <section className="hero">
        <img className="hero-image" src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=2000&q=85" alt="" fetchPriority="high" />
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-copy">
            <span className="hero-kicker"><MapPinned size={14} /> Thoughtful group travel across Pakistan</span>
            <h1>Your journey,<br />your vehicle,<br /><span>your way.</span></h1>
            <p>Find a verified ride for every reason to get together. From family celebrations to the long-awaited getaway, travel on your terms.</p>
            <div className="hero-actions">
              <Link href="/vehicles" className="button button-primary"><Compass size={17} /> Explore vehicles <ArrowRight size={16} /></Link>
              <Link href="/bookings" className="button button-ghost">Track my trip</Link>
            </div>
            <div className="hero-proof">
              <span><ShieldCheck size={15} /> Verified owners</span>
              <span><CheckCircle2 size={15} /> Secure booking</span>
              <span><MapPinned size={15} /> Live trip tracking</span>
            </div>
          </div>
        </div>
      </section>

      <SearchPanel />

      <section className="container section-space">
        <div className="section-heading">
          <span className="eyebrow">Travel with confidence</span>
          <h2 className="section-title">Every journey deserves peace of mind.</h2>
          <p className="section-copy">A better group ride begins before you leave. Book with confidence and keep your people close, wherever the road takes you.</p>
        </div>
        <div className="feature-grid">
          <FeatureCard icon={ShieldCheck} title="Verified vehicle owners" description="Vehicle and owner details are reviewed before a ride joins the Sawari fleet." />
          <FeatureCard icon={CalendarCheck2} title="A secure booking experience" description="Share your trip details, choose a payment method and keep your booking information in one place." />
          <FeatureCard icon={MapPinned} title="Live GPS trip tracking" description="Check available trip location updates and share a map with the people waiting for you." />
        </div>
      </section>

      <section className="featured-section section-space">
        <div className="container">
          <div className="section-heading" style={{ display: 'flex', alignItems: 'end', justifyContent: 'space-between', gap: 20 }}>
            <div>
              <span className="eyebrow">A fleet for every occasion</span>
              <h2 className="section-title">Find your kind of ride.</h2>
              <p className="section-copy">Browse real, currently listed vehicles and choose the right space for everyone.</p>
            </div>
            <Link href="/vehicles" className="button button-primary">View all vehicles <ArrowRight size={15} /></Link>
          </div>
          {vehicleError && <p role="status" className="status-banner status-error">{vehicleError}</p>}
          {loading ? (
            <div className="loading-grid">{[1, 2, 3].map((item) => <div key={item} className="skeleton-card" />)}</div>
          ) : featured.length ? (
            <div className="vehicle-grid">{featured.map((vehicle) => <VehicleCard key={vehicle._id} vehicle={vehicle} onBook={(item) => router.push(`/vehicles?vehicleId=${encodeURIComponent(item._id)}`)} />)}</div>
          ) : !vehicleError ? (
            <div className="empty-state">No vehicles are listed yet. Please check back soon.</div>
          ) : null}
          <div className="text-center" style={{ marginTop: 22 }}>
            <button type="button" onClick={handleSeed} disabled={seeding} className="text-xs font-semibold text-slate-500 hover:text-emerald-800">
              <span className="inline-flex items-center gap-1"><Sparkles size={13} /> {seeding ? 'Setting up…' : 'First-time setup: seed demo database'}</span>
            </button>
            {seedMsg && <p role={seedError ? 'alert' : 'status'} className={`text-xs mt-2 ${seedError ? 'text-rose-600' : 'text-emerald-800'}`}>{seedMsg}</p>}
          </div>
        </div>
      </section>

      <section className="container section-space">
        <div className="section-heading">
          <span className="eyebrow">Simple from start to finish</span>
          <h2 className="section-title">Your next trip, in three steps.</h2>
        </div>
        <div className="steps-grid">
          <article className="step-card"><div className="step-number">01</div><h3>Find your vehicle</h3><p>Explore verified vehicles and find the seats, features and price that suit your plans.</p></article>
          <article className="step-card"><div className="step-number">02</div><h3>Confirm your booking</h3><p>Tell us where you are going, when you are travelling and how you would like to pay.</p></article>
          <article className="step-card"><div className="step-number">03</div><h3>Enjoy and track</h3><p>Keep your trip details together and follow location updates when they are available.</p></article>
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 76 }}>
        <div className="cta-band">
          <div><h2>Make room for the whole journey.</h2><p>Find a vehicle that brings everyone along for the ride.</p></div>
          <Link href="/vehicles" className="button button-light">Explore the fleet <ArrowRight size={16} /></Link>
        </div>
      </section>
    </>
  );
}
