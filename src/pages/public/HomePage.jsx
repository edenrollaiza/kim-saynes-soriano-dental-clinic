import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Shield, Clock, Star, ArrowRight, ChevronDown, CheckCircle, Phone, MapPin } from 'lucide-react';
import { supabase } from '../../lib/supabase.js';

const heroStats = [
  { value: '5+', label: 'Years of Care' },
  { value: '500+', label: 'Happy Patients' },
  { value: '10+', label: 'Services Offered' },
  { value: '5★', label: 'Patient Rating' },
];

const whyChooseUs = [
  { icon: Shield, title: 'Safe & Hygienic', desc: 'Sterilized instruments and a spotlessly clean environment — because your health is our priority.' },
  { icon: Sparkles, title: 'Premium Results', desc: 'From whitening to orthodontics, every procedure is performed with precision for lasting results.' },
  { icon: Clock, title: 'Flexible Hours', desc: 'Open Monday through Saturday and by appointment on Sundays to fit your busy lifestyle.' },
  { icon: Star, title: 'Compassionate Care', desc: 'We understand dental anxiety — our gentle approach ensures every visit is comfortable and stress-free.' },
];

const testimonials = [
  { name: 'Maria Santos', rating: 5, text: 'Very satisfied with the result of my teeth whitening! The doctor and staff are very accommodating and professional.', service: 'Teeth Whitening' },
  { name: 'Juan dela Cruz', rating: 5, text: 'Super solid and napaka-accommodating po. Highly recommend this clinic to everyone in Alcala!', service: 'Dental Cleaning' },
  { name: 'Ana Reyes', rating: 5, text: 'I have been coming here for two years and I always leave feeling confident. Thank you, Doc!', service: 'Orthodontic Braces' },
];

function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

export default function HomePage() {
  const [featuredServices, setFeaturedServices] = useState([]);
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 50);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    supabase.from('services').select('*').eq('is_active', true).order('sort_order').limit(6).then(({ data }) => { if (data) setFeaturedServices(data); });
  }, []);

  const stats = useReveal();
  const why = useReveal();
  const services = useReveal();
  const testimonialsSec = useReveal();
  const cta = useReveal();

  return (
    <div style={{ overflowX: 'hidden' }}>
      {/* HERO */}
      <section style={{ minHeight: '100vh', position: 'relative', display: 'flex', alignItems: 'center', overflow: 'hidden', background: 'var(--charcoal-900)' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `url(https://images.pexels.com/photos/3881449/pexels-photo-3881449.jpeg?auto=compress&cs=tinysrgb&w=1400)`, backgroundSize: 'cover', backgroundPosition: 'center 30%', opacity: 0.3 }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(26,20,8,0.92) 0%, rgba(45,35,10,0.75) 50%, rgba(26,26,26,0.85) 100%)' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 80% 60%, rgba(201,160,48,0.12) 0%, transparent 65%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: 'var(--nav-height)' }}>
          <div style={{ maxWidth: '680px', opacity: heroVisible ? 1 : 0, transform: heroVisible ? 'translateY(0)' : 'translateY(32px)', transition: 'opacity 0.8s ease, transform 0.8s ease' }}>
            <span style={{ display: 'inline-block', padding: '6px 16px', background: 'rgba(201,160,48,0.12)', border: '1px solid rgba(201,160,48,0.3)', borderRadius: 'var(--radius-full)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold-400)', marginBottom: 'var(--space-6)' }}>
              Premium Dental Care — Alcala, Pangasinan
            </span>
            <div style={{ marginBottom: 'var(--space-4)', color: 'rgba(255,255,255,0.25)', fontFamily: 'var(--font-serif)', fontSize: 'clamp(1rem, 2vw, 1.4rem)', fontStyle: 'italic', fontWeight: 300, letterSpacing: '0.15em' }}>
              — est. Alcala, Pangasinan —
            </div>
            <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.8rem, 6vw, 5rem)', fontWeight: 600, color: '#fff', lineHeight: 1.1, marginBottom: 'var(--space-6)', letterSpacing: '-0.01em' }}>
              <span style={{ fontStyle: 'italic', fontWeight: 300, opacity: 0.85 }}>Gentle</span> Care for{' '}
              <span style={{ background: 'linear-gradient(135deg, var(--gold-300), var(--gold-600))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', fontStyle: 'italic' }}>Every Smile</span>
            </h1>
            <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 300, fontSize: 'var(--text-lg)', color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, marginBottom: 'var(--space-8)', maxWidth: '520px', opacity: heroVisible ? 1 : 0, transform: heroVisible ? 'translateY(0)' : 'translateY(16px)', transition: 'opacity 0.8s ease 0.15s, transform 0.8s ease 0.15s' }}>
              A radiant smile is just one session away. Experience premium dental care delivered with warmth, precision, and a <span style={{ color: 'var(--gold-400)', fontWeight: 400 }}>gentle touch</span> at Saynes-Soriano Dental Clinic.
            </p>
            <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap', opacity: heroVisible ? 1 : 0, transform: heroVisible ? 'translateY(0)' : 'translateY(16px)', transition: 'opacity 0.8s ease 0.25s, transform 0.8s ease 0.25s' }}>
              <Link to="/book" className="btn btn-primary btn-lg">Book Appointment <ArrowRight size={18} /></Link>
              <Link to="/services" className="btn btn-lg" style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', border: '1.5px solid rgba(255,255,255,0.2)' }}>Our Services</Link>
            </div>
          </div>
        </div>
        <a href="#stats" style={{ position: 'absolute', bottom: 'var(--space-8)', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', color: 'rgba(255,255,255,0.4)', animation: 'bounce 2s ease infinite', opacity: heroVisible ? 1 : 0, transition: 'opacity 1s ease 0.8s' }}>
          <ChevronDown size={20} />
        </a>
        <style>{`@keyframes bounce { 0%,100%{transform:translateX(-50%) translateY(0)}50%{transform:translateX(-50%) translateY(6px)} }`}</style>
      </section>

      {/* STATS */}
      <section id="stats" style={{ background: 'var(--charcoal-900)', paddingBottom: 'var(--space-16)' }}>
        <div className="container">
          <div ref={stats.ref} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 'var(--space-1)', background: 'rgba(201,160,48,0.08)', border: '1px solid rgba(201,160,48,0.2)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-8)' }}>
            {heroStats.map((stat, i) => (
              <div key={stat.label} style={{ textAlign: 'center', padding: 'var(--space-4)', opacity: stats.visible ? 1 : 0, transform: stats.visible ? 'translateY(0)' : 'translateY(20px)', transition: `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s` }}>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, background: 'linear-gradient(135deg, var(--gold-300), var(--gold-600))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1, marginBottom: 'var(--space-1)' }}>{stat.value}</div>
                <div style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="section" style={{ background: 'var(--ivory-50)' }}>
        <div className="container">
          <div ref={why.ref} style={{ textAlign: 'center', marginBottom: 'var(--space-16)', opacity: why.visible ? 1 : 0, transform: why.visible ? 'translateY(0)' : 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}>
            <span className="section-label">Why Choose Us</span>
            <div className="gold-line" style={{ margin: '0 auto var(--space-4)' }} />
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600, color: 'var(--charcoal-900)', marginBottom: 'var(--space-4)' }}>A Clinic That <span style={{ fontStyle: 'italic', fontWeight: 300 }}>Truly</span> Cares</h2>
            <p style={{ fontSize: 'var(--text-lg)', color: 'var(--charcoal-500)', maxWidth: '520px', margin: '0 auto', lineHeight: 1.7 }}>At Saynes-Soriano, we combine clinical expertise with <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--gold-600)', fontWeight: 400 }}>genuine warmth</span> to deliver an experience unlike any other dental visit.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--space-6)' }}>
            {whyChooseUs.map((item, i) => (
              <div key={item.title} style={{ background: '#fff', borderRadius: 'var(--radius-xl)', padding: 'var(--space-8)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--ivory-200)', opacity: why.visible ? 1 : 0, transform: why.visible ? 'translateY(0)' : 'translateY(32px)', transition: `opacity 0.5s ease ${i * 0.1 + 0.2}s, transform 0.5s ease ${i * 0.1 + 0.2}s` }}
                onMouseEnter={e => { e.currentTarget.style.boxShadow = 'var(--shadow-gold)'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.transition = 'all var(--transition-base)'; }}
                onMouseLeave={e => { e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                <div style={{ width: '52px', height: '52px', background: 'linear-gradient(135deg, var(--gold-100), var(--ivory-200))', borderRadius: 'var(--radius-lg)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--space-5)' }}>
                  <item.icon size={24} style={{ color: 'var(--gold-600)' }} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-xl)', fontWeight: 600, marginBottom: 'var(--space-3)', color: 'var(--charcoal-900)' }}>{item.title}</h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--charcoal-500)', lineHeight: 1.7 }}><span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 300, color: 'var(--charcoal-600)', fontSize: '1.2em' }}>"</span>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="section" style={{ background: 'var(--charcoal-900)' }}>
        <div className="container">
          <div ref={services.ref} style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 'var(--space-6)', marginBottom: 'var(--space-12)', opacity: services.visible ? 1 : 0, transform: services.visible ? 'translateY(0)' : 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}>
            <div>
              <span style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold-400)', display: 'block', marginBottom: 'var(--space-3)' }}>What We Offer</span>
              <div style={{ width: '60px', height: '2px', background: 'linear-gradient(to right, var(--gold-400), var(--gold-600))', borderRadius: '2px', marginBottom: 'var(--space-4)' }} />
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600, color: '#fff' }}>Our <span style={{ fontStyle: 'italic', fontWeight: 300 }}>Services</span></h2>
            </div>
            <Link to="/services" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', color: 'var(--gold-400)', fontSize: 'var(--text-sm)', fontWeight: 500 }}
              onMouseEnter={e => (e.currentTarget.style.gap = 'var(--space-3)')}
              onMouseLeave={e => (e.currentTarget.style.gap = 'var(--space-2)')}
            >View All <ArrowRight size={16} /></Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 'var(--space-5)' }}>
            {featuredServices.map((service, i) => (
              <div key={service.id} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)', cursor: 'default', transition: 'all var(--transition-base)', opacity: services.visible ? 1 : 0, transform: services.visible ? 'translateY(0)' : 'translateY(24px)', transitionDelay: `${i * 0.07 + 0.2}s` }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(201,160,48,0.08)'; e.currentTarget.style.borderColor = 'rgba(201,160,48,0.3)'; e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-gold)'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none'; }}
              >
                <div style={{ display: 'inline-block', padding: '4px 10px', background: 'rgba(201,160,48,0.12)', border: '1px solid rgba(201,160,48,0.2)', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', fontWeight: 500, color: 'var(--gold-400)', marginBottom: 'var(--space-4)' }}>{service.category}</div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-xl)', fontWeight: 600, color: '#fff', marginBottom: 'var(--space-3)', lineHeight: 1.3 }}>{service.name}</h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, marginBottom: 'var(--space-5)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{service.description}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 'var(--space-4)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--gold-400)' }}>{service.price_range}</span>
                  <span style={{ fontSize: 'var(--text-xs)', color: 'rgba(255,255,255,0.35)', display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={12} />{service.duration}</span>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 'var(--space-12)' }}>
            <Link to="/book" className="btn btn-primary btn-lg">Book a Service <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>

      {/* WHITENING SPOTLIGHT */}
      <section className="section" style={{ background: 'var(--ivory-50)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(201,160,48,0.08) 0%, transparent 70%)', borderRadius: '50%' }} />
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-16)', alignItems: 'center' }} className="whitening-grid">
            <div style={{ display: 'grid', gridTemplateRows: '1fr 1fr', gap: 'var(--space-3)', aspectRatio: '1' }}>
              <div style={{ background: `url(https://images.pexels.com/photos/3845766/pexels-photo-3845766.jpeg?auto=compress&cs=tinysrgb&w=800) center/cover`, borderRadius: 'var(--radius-xl)' }} />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-3)' }}>
                <div style={{ background: `url(https://images.pexels.com/photos/3779705/pexels-photo-3779705.jpeg?auto=compress&cs=tinysrgb&w=400) center/cover`, borderRadius: 'var(--radius-xl)' }} />
                <div style={{ background: 'linear-gradient(135deg, var(--gold-500), var(--gold-800))', borderRadius: 'var(--radius-xl)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-4)', textAlign: 'center' }}>
                  <Sparkles size={28} style={{ color: '#fff', marginBottom: 'var(--space-2)' }} />
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-lg)', fontWeight: 600, color: '#fff', lineHeight: 1.2 }}>Radiant Results</span>
                </div>
              </div>
            </div>
            <div>
              <span className="section-label">Spotlight</span>
              <div className="gold-line" />
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 600, color: 'var(--charcoal-900)', marginBottom: 'var(--space-4)', lineHeight: 1.2 }}>A <span style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--gold-600)' }}>Radiant</span> Smile is Just One Session Away</h2>
              <p style={{ fontSize: 'var(--text-base)', color: 'var(--charcoal-500)', lineHeight: 1.8, marginBottom: 'var(--space-6)' }}>Our professional teeth whitening treatment uses <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400, color: 'var(--charcoal-700)' }}>advanced bleaching technology</span> to safely remove years of staining — giving you a brighter, more confident smile in under 90 minutes.</p>
              <ul style={{ marginBottom: 'var(--space-8)', display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {['Visibly whiter teeth in one session','Safe, professional-grade treatment','Long-lasting results with proper care','Comfortable and gentle procedure'].map(item => (
                  <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', fontSize: 'var(--text-sm)', color: 'var(--charcoal-600)' }}>
                    <CheckCircle size={16} style={{ color: 'var(--gold-500)', flexShrink: 0 }} />{item}
                  </li>
                ))}
              </ul>
              <Link to="/book" className="btn btn-primary">Book Teeth Whitening <ArrowRight size={16} /></Link>
            </div>
          </div>
        </div>
        <style>{`@media (max-width: 768px) { .whitening-grid { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      {/* TESTIMONIALS */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div ref={testimonialsSec.ref} style={{ textAlign: 'center', marginBottom: 'var(--space-12)', opacity: testimonialsSec.visible ? 1 : 0, transform: testimonialsSec.visible ? 'translateY(0)' : 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}>
            <span className="section-label">Patient Stories</span>
            <div className="gold-line" style={{ margin: '0 auto var(--space-4)' }} />
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600, color: 'var(--charcoal-900)' }}>What Our <span style={{ fontStyle: 'italic', fontWeight: 300 }}>Patients</span> Say</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--space-6)' }}>
            {testimonials.map((t, i) => (
              <div key={t.name} style={{ background: 'var(--ivory-50)', border: '1px solid var(--ivory-200)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-8)', opacity: testimonialsSec.visible ? 1 : 0, transform: testimonialsSec.visible ? 'translateY(0)' : 'translateY(24px)', transition: `opacity 0.5s ease ${i * 0.12}s, transform 0.5s ease ${i * 0.12}s` }}>
                <div style={{ display: 'flex', marginBottom: 'var(--space-4)' }}>
                  {[...Array(t.rating)].map((_, j) => <Star key={j} size={16} style={{ color: 'var(--gold-500)', fill: 'var(--gold-500)' }} />)}
                </div>
                <p style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-lg)', fontStyle: 'italic', fontWeight: 300, color: 'var(--charcoal-700)', lineHeight: 1.7, marginBottom: 'var(--space-6)' }}>"{t.text}"</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', color: 'var(--charcoal-800)' }}>{t.name}</div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--charcoal-400)' }}>{t.service}</div>
                  </div>
                  <div style={{ width: '36px', height: '36px', background: 'linear-gradient(135deg, var(--gold-400), var(--gold-600))', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-serif)', fontWeight: 700, color: '#fff', fontSize: 'var(--text-base)' }}>
                    {t.name[0]}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" ref={cta.ref} style={{ background: 'linear-gradient(135deg, var(--charcoal-900) 0%, #1a1408 100%)', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(201,160,48,0.1) 0%, transparent 65%)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <div style={{ opacity: cta.visible ? 1 : 0, transform: cta.visible ? 'translateY(0)' : 'translateY(24px)', transition: 'opacity 0.6s ease, transform 0.6s ease' }}>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold-400)', display: 'block', marginBottom: 'var(--space-4)' }}>Ready to Transform Your Smile?</span>
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 600, color: '#fff', marginBottom: 'var(--space-6)', lineHeight: 1.2 }}>Book Your <span style={{ fontStyle: 'italic', fontWeight: 300 }}>Appointment</span> Today</h2>
            <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 300, fontSize: 'var(--text-lg)', color: 'rgba(255,255,255,0.6)', maxWidth: '480px', margin: '0 auto var(--space-10)', lineHeight: 1.7 }}>Take the first step toward your best smile. Our team is ready to welcome you with <span style={{ color: 'var(--gold-400)', fontWeight: 400 }}>warmth</span> and expertise.</p>
            <div style={{ display: 'flex', gap: 'var(--space-4)', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/book" className="btn btn-primary btn-lg">Book Appointment <ArrowRight size={18} /></Link>
              <Link to="/contact" className="btn btn-lg" style={{ background: 'rgba(255,255,255,0.08)', color: '#fff', border: '1.5px solid rgba(255,255,255,0.2)' }}><Phone size={16} /> Contact Us</Link>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 'var(--space-3)', marginTop: 'var(--space-8)', fontSize: 'var(--text-sm)', color: 'rgba(255,255,255,0.45)' }}>
              <MapPin size={14} style={{ color: 'var(--gold-500)' }} />
              Kayaban Bldg., Poblacion East, Alcala, Pangasinan
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
