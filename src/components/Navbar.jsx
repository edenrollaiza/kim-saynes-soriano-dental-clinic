import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Home', exact: true },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const transparent = isHomePage && !scrolled;

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        height: 'var(--nav-height)',
        display: 'flex',
        alignItems: 'center',
        transition: 'background var(--transition-slow), box-shadow var(--transition-slow)',
        background: transparent ? 'transparent' : 'rgba(255,255,255,0.97)',
        backdropFilter: transparent ? 'none' : 'blur(12px)',
        boxShadow: transparent ? 'none' : 'var(--shadow-sm)',
        borderBottom: transparent ? 'none' : '1px solid var(--ivory-200)',
      }}
    >
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none', lineHeight: 1.1 }}>
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
              fontWeight: 600,
              color: transparent ? '#fff' : 'var(--charcoal-900)',
              letterSpacing: '0.02em',
              transition: 'color var(--transition-slow)',
            }}
          >
            Saynes-<span style={{ fontStyle: 'italic', fontWeight: 400 }}>Soriano</span>
          </span>
          <span
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: 'var(--text-xs)',
              fontWeight: 400,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: transparent ? 'var(--gold-300)' : 'var(--gold-600)',
              transition: 'color var(--transition-slow)',
            }}
          >
            Dental Clinic
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-8)' }}>
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.exact}
              style={({ isActive }) => ({
                fontFamily: 'var(--font-sans)',
                fontSize: 'var(--text-sm)',
                fontWeight: 500,
                letterSpacing: '0.04em',
                color: isActive ? 'var(--gold-600)' : transparent ? 'rgba(255,255,255,0.85)' : 'var(--charcoal-700)',
                textDecoration: 'none',
                position: 'relative',
                paddingBottom: '4px',
                transition: 'color var(--transition-base)',
              })}
            >
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      height: '2px',
                      background: 'linear-gradient(to right, var(--gold-400), var(--gold-600))',
                      borderRadius: '2px',
                      transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                      transition: 'transform var(--transition-base)',
                      transformOrigin: 'left',
                    }}
                  />
                </>
              )}
            </NavLink>
          ))}
          <Link to="/book" className="btn btn-primary btn-sm" style={{ marginLeft: 'var(--space-2)' }}>
            Book Now
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="mobile-menu-btn"
          aria-label="Toggle navigation"
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            padding: 'var(--space-2)',
            color: transparent ? '#fff' : 'var(--charcoal-800)',
            transition: 'color var(--transition-fast)',
          }}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          top: 'var(--nav-height)',
          background: 'var(--charcoal-900)',
          zIndex: 999,
          display: 'flex',
          flexDirection: 'column',
          padding: 'var(--space-8) var(--space-6)',
          transform: menuOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.35s cubic-bezier(0.4,0,0.2,1)',
        }}
      >
        <nav style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.exact}
              style={({ isActive }) => ({
                fontFamily: 'var(--font-serif)',
                fontSize: 'var(--text-3xl)',
                fontWeight: 600,
                color: isActive ? 'var(--gold-400)' : 'rgba(255,255,255,0.85)',
                padding: 'var(--space-2) 0',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
                transition: 'color var(--transition-fast)',
              })}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/book" className="btn btn-primary" style={{ marginTop: 'var(--space-8)', alignSelf: 'flex-start' }}>
          Book Appointment
        </Link>
        <div
          style={{
            marginTop: 'auto',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
            color: 'var(--gold-400)',
            fontSize: 'var(--text-sm)',
          }}
        >
          <Phone size={16} />
          <span>Mon–Sat 8:30AM–4:00PM</span>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </header>
  );
}
