import Link from 'next/link';
import { Bus, Instagram, Mail, MapPin, Phone, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div>
          <Link href="/" className="brand" aria-label="Sawari home">
            <span className="brand-mark"><Bus size={21} /></span>
            <span><span className="brand-name">SAWARI</span><span className="brand-tagline">Go together</span></span>
          </Link>
          <p className="footer-about">Thoughtful group travel starts with the right vehicle. Discover verified rides for the journeys that matter.</p>
        </div>
        <div>
          <h3>Explore</h3>
          <div className="footer-links">
            <Link href="/">Home</Link>
            <Link href="/vehicles">Explore vehicles</Link>
            <Link href="/bookings">Track my trip</Link>
            <Link href="/register">Create an account</Link>
          </div>
        </div>
        <div>
          <h3>Your account</h3>
          <div className="footer-links">
            <Link href="/login">Sign in</Link>
            <Link href="/bookings">My bookings</Link>
            <Link href="/vehicles">Find a vehicle</Link>
          </div>
        </div>
        <div>
          <h3>Customer support</h3>
          <div className="footer-links">
            <span className="inline-flex items-center gap-2"><MapPin size={14} /> Karachi, Pakistan</span>
            <span className="inline-flex items-center gap-2"><Phone size={14} /> Booking support through your account</span>
            <span className="inline-flex items-center gap-2"><Mail size={14} /> Sign in to manage your trip</span>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} SAWARI. Travel better, together.</span>
        <div className="footer-socials" aria-label="Social links">
          <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={15} /></a>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={15} /></a>
        </div>
      </div>
    </footer>
  );
}
