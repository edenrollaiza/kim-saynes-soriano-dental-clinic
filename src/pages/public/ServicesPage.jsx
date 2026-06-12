import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Clock, ArrowRight, Search } from 'lucide-react';
import { supabase } from '../../lib/supabase.js';

const defaultServices = [
  { id: 'teeth-whitening', name: 'Professional Teeth Whitening', description: 'Brighten your smile safely and effectively with a single in-office whitening session.', category: 'Cosmetic', price_range: '₱2,500 - ₱4,500', duration: '60 min' },
  { id: 'dental-cleaning', name: 'Dental Cleaning & Scaling', description: 'Comprehensive cleaning to remove plaque, tartar, and surface stains for healthier gums.', category: 'Preventive', price_range: '₱800 - ₱1,200', duration: '45 min' },
  { id: 'composite-filling', name: 'Composite Tooth Filling', description: 'Natural-looking tooth-colored fillings for cavities and small restorations.', category: 'Restorative', price_range: '₱1,000 - ₱1,800', duration: '30 min' },
  { id: 'orthodontics', name: 'Clear Aligner Consultation', description: 'Personalized aligner treatment planning for straighter teeth without braces.', category: 'Orthodontics', price_range: '₱1,500 Consultation', duration: '30 min' },
  { id: 'dental-implant', name: 'Dental Implant Consultation', description: 'A complete evaluation for replacing missing teeth with long-lasting dental implants.', category: 'Surgical', price_range: '₱2,000 Consultation', duration: '30 min' },
];

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    supabase.from('services').select('*').eq('is_active', true).order('sort_order')
      .then(({ data, error }) => {
        if (error || !Array.isArray(data) || data.length === 0) {
          setServices(defaultServices);
        } else {
          setServices(data);
        }
      })
      .catch(() => setServices(defaultServices))
      .finally(() => setLoading(false));
  }, []);

  const allCategories = ['All', ...Array.from(new Set(services.map(s => s.category)))];

  const filtered = services.filter(s => {
    const matchCat = activeCategory === 'All' || s.category === activeCategory;
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="page-hero-label">What We Offer</span>
          <h1 className="page-hero-title">Our <span style={{ fontStyle: 'italic', fontWeight: 300 }}>Dental</span> Services</h1>
          <p className="page-hero-subtitle" style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 300 }}>From routine cleanings to advanced cosmetic procedures — comprehensive care tailored to your needs.</p>
        </div>
      </section>

      {/* Filter Bar */}
      <section style={{ background: '#fff', borderBottom: '1px solid var(--ivory-200)', padding: 'var(--space-6) 0', position: 'sticky', top: 'var(--nav-height)', zIndex: 50, boxShadow: 'var(--shadow-xs)' }}>
        <div className="container" style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: '1 1 200px', maxWidth: '300px' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--charcoal-400)' }} />
            <input className="form-control" placeholder="Search services..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: '36px' }} />
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
            {allCategories.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)} style={{ padding: '6px 16px', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', fontWeight: 500, border: '1.5px solid', cursor: 'pointer', transition: 'all var(--transition-fast)', background: activeCategory === cat ? 'var(--gold-500)' : 'transparent', borderColor: activeCategory === cat ? 'var(--gold-500)' : 'var(--charcoal-200)', color: activeCategory === cat ? '#fff' : 'var(--charcoal-600)', fontFamily: 'var(--font-sans)' }}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="section" style={{ background: 'var(--ivory-50)' }}>
        <div className="container">
          {loading ? (
            <div className="loading-center"><div className="spinner" /></div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 'var(--space-16) 0', color: 'var(--charcoal-400)' }}>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-2xl)', marginBottom: 'var(--space-2)' }}>No services found</p>
              <p style={{ fontSize: 'var(--text-sm)' }}>Try adjusting your search or filter.</p>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-6)' }}>
              {filtered.map(service => (
                <div key={service.id} style={{ background: '#fff', border: '1px solid var(--ivory-200)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', transition: 'all var(--transition-base)', boxShadow: 'var(--shadow-sm)' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-gold)'; e.currentTarget.style.borderColor = 'rgba(201,160,48,0.3)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.borderColor = 'var(--ivory-200)'; }}
                >
                  <div style={{ height: '4px', background: 'linear-gradient(to right, var(--gold-400), var(--gold-700))' }} />
                  <div style={{ padding: 'var(--space-6)' }}>
                    <div style={{ display: 'inline-block', padding: '4px 10px', background: 'var(--gold-50)', border: '1px solid var(--gold-100)', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', fontWeight: 500, color: 'var(--gold-700)', marginBottom: 'var(--space-4)' }}>
                      {service.category}
                    </div>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--charcoal-900)', marginBottom: 'var(--space-3)', lineHeight: 1.3 }}>{service.name}</h3>
                    <p style={{ fontSize: 'var(--text-sm)', color: 'var(--charcoal-500)', lineHeight: 1.7, marginBottom: 'var(--space-5)' }}>{service.description}</p>
                    <div style={{ paddingTop: 'var(--space-4)', borderTop: '1px solid var(--ivory-200)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-4)' }}>
                      <div>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--charcoal-400)', marginBottom: '2px' }}>Starting from</div>
                        <div style={{ fontSize: 'var(--text-base)', fontWeight: 600, color: 'var(--gold-600)' }}>{service.price_range}</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--charcoal-400)', marginBottom: '2px' }}>Duration</div>
                        <div style={{ fontSize: 'var(--text-sm)', color: 'var(--charcoal-600)', display: 'flex', alignItems: 'center', gap: '4px', justifyContent: 'flex-end' }}>
                          <Clock size={13} style={{ color: 'var(--charcoal-400)' }} />{service.duration}
                        </div>
                      </div>
                    </div>
                    <Link to="/book" className="btn btn-outline" style={{ width: '100%', justifyContent: 'center', borderRadius: 'var(--radius-md)' }}>Book This Service</Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="section" style={{ background: 'var(--charcoal-900)', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600, color: '#fff', marginBottom: 'var(--space-4)' }}>Not Sure Which <span style={{ fontStyle: 'italic', fontWeight: 300 }}>Service</span> You Need?</h2>
          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 300, color: 'rgba(255,255,255,0.6)', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-8)', maxWidth: '480px', margin: '0 auto var(--space-8)' }}>
            Book a consultation and our dentist will guide you to the best treatment plan for your smile.
          </p>
          <Link to="/book" className="btn btn-primary btn-lg">Book Consultation <ArrowRight size={18} /></Link>
        </div>
      </section>
    </div>
  );
}
