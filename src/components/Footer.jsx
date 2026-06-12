import { Link } from 'react-router-dom';
import { MapPin, Clock, Mail, Heart } from 'lucide-react';

const services = [
  'Teeth Whitening',
  'Dental Cleaning',
  'Orthodontic Braces',
  'Dental Fillings',
  'Root Canal Treatment',
  'Dental Veneers',
];

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Our Services' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/book', label: 'Book Appointment' },
  { to: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer style={{ background: 'var(--charcoal-900)', color: 'rgba(255,255,255,0.7)', paddingTop: 'var(--space-20)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-12)', paddingBottom: 'var(--space-16)' }}>
          {/* Brand */}
          <div>
            <div style={{ marginBottom: 'var(--space-6)' }}>
              <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-2xl)', fontWeight: 600, color: '#fff', lineHeight: 1.2, marginBottom: 'var(--space-1)' }}>
                Saynes-<span style={{ fontStyle: 'italic', fontWeight: 400 }}>Soriano</span>
              </div>
              <div style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold-400)' }}>
                Dental Clinic
              </div>
            </div>
            <p style={{ fontSize: 'var(--text-sm)', lineHeight: 1.8, color: 'rgba(255,255,255,0.5)', maxWidth: '260px' }}>
              <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 300, color: 'rgba(255,255,255,0.65)' }}>Gentle care</span> for every smile. Providing premium dental services to the community of Alcala, Pangasinan with compassion and excellence.
            </p>
            <div style={{ width: '40px', height: '2px', background: 'linear-gradient(to right, var(--gold-500), var(--gold-700))', marginTop: 'var(--space-5)', borderRadius: '2px' }} />
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold-400)', marginBottom: 'var(--space-5)' }}>
              Navigation
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {quickLinks.map(link => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    style={{ fontSize: 'var(--text-sm)', color: 'rgba(255,255,255,0.6)', transition: 'color var(--transition-fast)', display: 'inline-block' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold-400)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold-400)', marginBottom: 'var(--space-5)' }}>
              Our Services
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
              {services.map(service => (
                <li key={service}>
                  <Link
                    to="/services"
                    style={{ fontSize: 'var(--text-sm)', color: 'rgba(255,255,255,0.6)', transition: 'color var(--transition-fast)' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold-400)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.6)')}
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold-400)', marginBottom: 'var(--space-5)' }}>
              Visit Us
            </h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <li style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start' }}>
                <MapPin size={16} style={{ color: 'var(--gold-500)', flexShrink: 0, marginTop: '2px' }} />
                <span style={{ fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>
                  Kayaban Bldg., Poblacion East,<br />Alcala, Pangasinan 2425
                </span>
              </li>
              <li style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start' }}>
                <Clock size={16} style={{ color: 'var(--gold-500)', flexShrink: 0, marginTop: '2px' }} />
                <div style={{ fontSize: 'var(--text-sm)', lineHeight: 1.8 }}>
                  <div>Mon–Sat: 8:30 AM – 4:00 PM</div>
                  <div>Sunday: By Appointment</div>
                </div>
              </li>
              <li style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'center' }}>
                <Mail size={16} style={{ color: 'var(--gold-500)', flexShrink: 0 }} />
                <span style={{ fontSize: 'var(--text-sm)' }}>saynessorianodentalclinic</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: 'var(--space-6) 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
          <p style={{ fontSize: 'var(--text-xs)', color: 'rgba(255,255,255,0.35)' }}>
            &copy; {new Date().getFullYear()} Saynes-Soriano Dental Clinic. All rights reserved.
          </p>
          <p style={{ fontSize: 'var(--text-xs)', color: 'rgba(255,255,255,0.35)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            Made with <Heart size={12} style={{ color: 'var(--gold-500)' }} /> for <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic' }}>healthier smiles</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
