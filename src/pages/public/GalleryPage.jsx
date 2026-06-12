import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, X, ZoomIn } from 'lucide-react';

const galleryItems = [
  { id: '1', title: 'Teeth Whitening Result', description: 'Before & After — Professional whitening achieved C1 shade in a single session.', image: 'https://images.pexels.com/photos/3762940/pexels-photo-3762940.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Before & After' },
  { id: '2', title: 'Modern Dental Suite', description: 'Our fully equipped, sanitized treatment room for your comfort.', image: 'https://images.pexels.com/photos/4269933/pexels-photo-4269933.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Clinic' },
  { id: '3', title: 'Happy Patient', description: 'Every smile tells a story — and we are honored to be part of yours.', image: 'https://images.pexels.com/photos/3779705/pexels-photo-3779705.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Patients' },
  { id: '4', title: 'Precision Dental Work', description: 'Meticulous craftsmanship in every restoration and cosmetic procedure.', image: 'https://images.pexels.com/photos/3845766/pexels-photo-3845766.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Procedures' },
  { id: '5', title: 'Orthodontic Transformation', description: 'Beautifully aligned teeth through our orthodontic treatment program.', image: 'https://images.pexels.com/photos/5726794/pexels-photo-5726794.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Before & After' },
  { id: '6', title: 'Dental Consultation', description: 'Personalized treatment planning in a warm, welcoming environment.', image: 'https://images.pexels.com/photos/6812558/pexels-photo-6812558.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Clinic' },
  { id: '7', title: 'Satisfied Patient Smile', description: 'The most rewarding part of our work — seeing our patients leave happy.', image: 'https://images.pexels.com/photos/3845811/pexels-photo-3845811.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Patients' },
  { id: '8', title: 'Composite Filling', description: 'Tooth-colored restorations that blend seamlessly with natural teeth.', image: 'https://images.pexels.com/photos/3985163/pexels-photo-3985163.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Procedures' },
  { id: '9', title: 'Five-Rooted Molar', description: 'When anatomy surprises you — a rare five-rooted mandibular 1st molar.', image: 'https://images.pexels.com/photos/3845810/pexels-photo-3845810.jpeg?auto=compress&cs=tinysrgb&w=800', category: 'Clinical Cases' },
];

const categories = ['All', 'Before & After', 'Clinic', 'Patients', 'Procedures', 'Clinical Cases'];

function Lightbox({ item, onClose, onPrev, onNext }) {
  return (
    <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.92)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-8)', animation: 'fadeInOverlay 0.2s ease' }}>
      <style>{`@keyframes fadeInOverlay { from { opacity: 0 } to { opacity: 1 } }`}</style>
      <button onClick={onClose} style={{ position: 'absolute', top: 'var(--space-5)', right: 'var(--space-5)', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '44px', height: '44px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', cursor: 'pointer' }}>
        <X size={20} />
      </button>
      <button onClick={e => { e.stopPropagation(); onPrev(); }} style={{ position: 'absolute', left: 'var(--space-5)', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '48px', height: '48px', color: '#fff', cursor: 'pointer', fontSize: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>‹</button>
      <button onClick={e => { e.stopPropagation(); onNext(); }} style={{ position: 'absolute', right: 'var(--space-5)', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.1)', border: 'none', borderRadius: '50%', width: '48px', height: '48px', color: '#fff', cursor: 'pointer', fontSize: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>›</button>
      <div onClick={e => e.stopPropagation()} style={{ maxWidth: '800px', width: '100%', background: 'var(--charcoal-900)', borderRadius: 'var(--radius-2xl)', overflow: 'hidden', boxShadow: '0 25px 60px rgba(0,0,0,0.5)' }}>
        <img src={item.image} alt={item.title} style={{ width: '100%', maxHeight: '500px', objectFit: 'cover', display: 'block' }} />
        <div style={{ padding: 'var(--space-6)' }}>
          <span style={{ display: 'inline-block', padding: '2px 10px', background: 'rgba(201,160,48,0.15)', border: '1px solid rgba(201,160,48,0.25)', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', color: 'var(--gold-400)', marginBottom: 'var(--space-2)' }}>{item.category}</span>
          <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-2xl)', color: '#fff', marginBottom: 'var(--space-2)' }}>{item.title}</h3>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 'var(--text-sm)', lineHeight: 1.6 }}>{item.description}</p>
        </div>
      </div>
    </div>
  );
}

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered = activeCategory === 'All' ? galleryItems : galleryItems.filter(item => item.category === activeCategory);

  const handlePrev = () => setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
  const handleNext = () => setLightboxIndex((lightboxIndex + 1) % filtered.length);

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="page-hero-label">Our Work</span>
          <h1 className="page-hero-title"><span style={{ fontStyle: 'italic', fontWeight: 300 }}>Gallery</span></h1>
          <p className="page-hero-subtitle" style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 300 }}>Real results, real smiles. Browse our collection of before-and-afters, clinic moments, and transformed lives.</p>
        </div>
      </section>

      <section style={{ background: '#fff', borderBottom: '1px solid var(--ivory-200)', padding: 'var(--space-5) 0', position: 'sticky', top: 'var(--nav-height)', zIndex: 50, boxShadow: 'var(--shadow-xs)' }}>
        <div className="container" style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} style={{ padding: '6px 16px', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', fontWeight: 500, border: '1.5px solid', cursor: 'pointer', transition: 'all var(--transition-fast)', background: activeCategory === cat ? 'var(--gold-500)' : 'transparent', borderColor: activeCategory === cat ? 'var(--gold-500)' : 'var(--charcoal-200)', color: activeCategory === cat ? '#fff' : 'var(--charcoal-600)', fontFamily: 'var(--font-sans)' }}>
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="section" style={{ background: 'var(--ivory-50)' }}>
        <div className="container">
          <div style={{ columns: '3 280px', gap: 'var(--space-4)' }}>
            {filtered.map((item, i) => (
              <div key={item.id} onClick={() => setLightboxIndex(i)} style={{ breakInside: 'avoid', marginBottom: 'var(--space-4)', borderRadius: 'var(--radius-xl)', overflow: 'hidden', position: 'relative', cursor: 'pointer', boxShadow: 'var(--shadow-sm)', transition: 'transform var(--transition-base), box-shadow var(--transition-base)' }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-lg)'; const overlay = e.currentTarget.querySelector('.gallery-overlay'); if (overlay) overlay.style.opacity = '1'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; const overlay = e.currentTarget.querySelector('.gallery-overlay'); if (overlay) overlay.style.opacity = '0'; }}
              >
                <img src={item.image} alt={item.title} style={{ width: '100%', display: 'block', objectFit: 'cover' }} loading="lazy" />
                <div className="gallery-overlay" style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,20,8,0.9) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)', opacity: 0, transition: 'opacity var(--transition-base)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: 'var(--space-5)' }}>
                  <div style={{ position: 'absolute', top: 'var(--space-4)', right: 'var(--space-4)', background: 'rgba(255,255,255,0.15)', borderRadius: '50%', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <ZoomIn size={16} style={{ color: '#fff' }} />
                  </div>
                  <span style={{ padding: '3px 10px', background: 'rgba(201,160,48,0.25)', border: '1px solid rgba(201,160,48,0.3)', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', color: 'var(--gold-300)', marginBottom: 'var(--space-2)', width: 'fit-content' }}>{item.category}</span>
                  <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-base)', fontWeight: 600, color: '#fff' }}>{item.title}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {lightboxIndex !== null && (
        <Lightbox item={filtered[lightboxIndex]} onClose={() => setLightboxIndex(null)} onPrev={handlePrev} onNext={handleNext} />
      )}

      <section className="section" style={{ background: '#fff', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600, color: 'var(--charcoal-900)', marginBottom: 'var(--space-4)' }}>Ready to Create Your Own <span style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--gold-600)' }}>Success Story</span>?</h2>
          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 300, color: 'var(--charcoal-500)', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-8)', maxWidth: '400px', margin: '0 auto var(--space-8)' }}>Book your appointment today and become our next happy patient.</p>
          <Link to="/book" className="btn btn-primary btn-lg">Book Appointment <ArrowRight size={18} /></Link>
        </div>
      </section>
    </div>
  );
}
