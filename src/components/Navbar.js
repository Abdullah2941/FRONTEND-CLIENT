'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Bus, CalendarDays, ChevronDown, ExternalLink, Globe, LogOut, Menu, UserRound, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

const links = [
  { href: '/', label: 'Home' },
  { href: '/vehicles', label: 'Explore vehicles' },
  { href: '/bookings', label: 'My bookings' },
  { href: '/bookings', label: 'Track my trip' },
];

export default function Navbar() {
  const { user, logoutUser, lang, toggleLang } = useApp();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const userName = user?.name || user?.user?.name || 'Your account';

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="nav-inner">
        <Link href="/" className="brand" onClick={closeMenu} aria-label="SAWARI home">
          <span className="brand-mark"><Bus size={21} /></span>
          <span><span className="brand-name">SAWARI</span><span className="brand-tagline">Go together</span></span>
        </Link>

        <nav className={`nav-links${menuOpen ? ' nav-links-open' : ''}`} aria-label="Main navigation">
          {links.map((link, index) => (
            <Link
              key={`${link.href}-${index}`}
              href={link.href}
              onClick={closeMenu}
              className={`nav-link${pathname === link.href ? ' nav-link-active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
          <a href="https://frontend-owner-zeta.vercel.app" target="_blank" rel="noreferrer" className="nav-link nav-portal-link">
            Owner portal <ExternalLink size={12} />
          </a>
          <a href="https://front-end-admin-msjg.vercel.app" target="_blank" rel="noreferrer" className="nav-link nav-portal-link">
            Admin portal <ExternalLink size={12} />
          </a>
          {!user && (
            <div className="nav-mobile-auth">
              <Link href="/login" onClick={closeMenu}>Log in</Link>
              <Link href="/register" onClick={closeMenu}>Create account</Link>
            </div>
          )}
        </nav>

        <div className="nav-actions">
          <button type="button" onClick={toggleLang} className="nav-language" aria-label="Switch language">
            <Globe size={15} /> {lang === 'en' ? 'اردو' : 'English'}
          </button>
          {user ? (
            <div className="nav-profile-wrap">
              <button
                type="button"
                className="nav-profile"
                onClick={() => setProfileOpen(!profileOpen)}
                aria-expanded={profileOpen}
                aria-haspopup="menu"
              >
                <span className="profile-avatar"><UserRound size={15} /></span>
                <span className="nav-profile-name">{userName}</span>
                <ChevronDown size={14} />
              </button>
              {profileOpen && (
                <div className="profile-menu" role="menu">
                  <Link href="/bookings" role="menuitem" onClick={() => setProfileOpen(false)}><CalendarDays size={15} /> My bookings</Link>
                  <button type="button" role="menuitem" onClick={() => { logoutUser(); setProfileOpen(false); closeMenu(); }}>
                    <LogOut size={15} /> Log out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="nav-auth-actions">
              <Link href="/login" className="nav-login">Log in</Link>
              <Link href="/register" className="nav-register">Get started</Link>
            </div>
          )}
          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
    </header>
  );
}
