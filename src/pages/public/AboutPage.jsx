import { Link } from 'react-router-dom';
import { Award, Heart, Users, CheckCircle, ArrowRight } from 'lucide-react';

const values = [
  { icon: Heart, title: 'Patient-First Philosophy', desc: 'Every decision we make revolves around your comfort, well-being, and smile goals.' },
  { icon: Award, title: 'Clinical Excellence', desc: 'Continuous learning and modern techniques ensure you receive the highest standard of care.' },
  { icon: Users, title: 'Community Commitment', desc: 'We are proud to serve the families of Alcala, Pangasinan and the surrounding communities.' },
];

const team = [
  {
    name: 'Dr. Saynes-Soriano',
    title: 'Lead Dentist & Clinic Director',
    image: 'https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=400',
    credentials: 'DMD, Graduate of a leading Philippine dental school',
    specialties: ['General Dentistry', 'Cosmetic Procedures', 'Orthodontics'],
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="page-hero-label">Our Story</span>
          <h1 className="page-hero-title">About <span style={{ fontStyle: 'italic', fontWeight: 300 }}>Saynes-Soriano</span><br />Dental Clinic</h1>
          <p className="page-hero-subtitle" style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 300 }}>Built on a foundation of gentle care, clinical excellence, and genuine love for every patient's smile.</p>
        </div>
      </section>

      {/* Mission */}
      <section className="section" style={{ background: 'var(--ivory-50)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-16)', alignItems: 'center' }} className="about-grid">
            <div>
              <span className="section-label">Our Mission</span>
              <div className="gold-line" />
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', fontWeight: 600, color: 'var(--charcoal-900)', marginBottom: 'var(--space-6)', lineHeight: 1.2 }}>
                <span style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--gold-600)' }}>Gentle</span> Care for Every Smile
              </h2>
              <p className="drop-cap" style={{ fontSize: 'var(--text-base)', color: 'var(--charcoal-500)', lineHeight: 1.9, marginBottom: 'var(--space-5)' }}>
                Saynes-Soriano Dental Clinic was founded with one core belief: every person deserves access to <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400, color: 'var(--charcoal-700)' }}>quality dental care</span> delivered with compassion and respect. Located at the heart of Alcala, Pangasinan, we have grown to become a trusted name in the community.
              </p>
              <p style={{ fontSize: 'var(--text-base)', color: 'var(--charcoal-500)', lineHeight: 1.9, marginBottom: 'var(--space-8)' }}>
                From your very first visit, you'll notice the <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', color: 'var(--gold-600)', fontWeight: 400 }}>difference</span> — a warm welcome, a clean and calming environment, and a dental team that listens before acting.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
                {['Modern, sterilized dental equipment', 'Personalized treatment plans', 'Transparent pricing with no hidden fees', 'Friendly, judgment-free environment'].map(point => (
                  <div key={point} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', fontSize: 'var(--text-sm)', color: 'var(--charcoal-600)' }}>
                    <CheckCircle size={16} style={{ color: 'var(--gold-500)', flexShrink: 0 }} />
                    {point}
                  </div>
                ))}
              </div>
            </div>
            <div style={{ position: 'relative' }}>
              <img
                src="https://images.pexels.com/photos/3881449/pexels-photo-3881449.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Dental care at Saynes-Soriano"
                style={{ width: '100%', borderRadius: 'var(--radius-2xl)', boxShadow: 'var(--shadow-xl)', objectFit: 'cover', aspectRatio: '4/5' }}
              />
              <div style={{ position: 'absolute', bottom: 'var(--space-6)', left: '-20px', background: 'linear-gradient(135deg, var(--gold-500), var(--gold-800))', borderRadius: 'var(--radius-xl)', padding: 'var(--space-5)', boxShadow: 'var(--shadow-gold)', minWidth: '160px' }}>
                <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-3xl)', fontWeight: 700, color: '#fff' }}>500+</div>
                <div style={{ fontSize: 'var(--text-xs)', color: 'rgba(255,255,255,0.8)', fontWeight: 500, letterSpacing: '0.05em' }}>Happy Patients</div>
              </div>
            </div>
          </div>
        </div>
        <style>{`@media (max-width: 768px) { .about-grid { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      {/* Values */}
      <section className="section" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <span className="section-label">What Drives Us</span>
            <div className="gold-line" style={{ margin: '0 auto var(--space-4)' }} />
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600, color: 'var(--charcoal-900)' }}>Our <span style={{ fontStyle: 'italic', fontWeight: 300 }}>Core</span> Values</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 'var(--space-6)' }}>
            {values.map(v => (
              <div key={v.title} style={{ background: 'var(--ivory-50)', border: '1px solid var(--ivory-200)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-8)', textAlign: 'center' }}>
                <div style={{ width: '64px', height: '64px', background: 'linear-gradient(135deg, var(--gold-100), var(--ivory-200))', borderRadius: 'var(--radius-xl)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-5)' }}>
                  <v.icon size={28} style={{ color: 'var(--gold-600)' }} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-xl)', fontWeight: 600, marginBottom: 'var(--space-3)', color: 'var(--charcoal-900)' }}>{v.title}</h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--charcoal-500)', lineHeight: 1.7 }}><span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 300, color: 'var(--charcoal-600)', fontSize: '1.2em' }}>"</span>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section" style={{ background: 'var(--charcoal-900)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--space-12)' }}>
            <span style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold-400)', display: 'block', marginBottom: 'var(--space-3)' }}>Meet the Team</span>
            <div style={{ width: '60px', height: '2px', background: 'linear-gradient(to right, var(--gold-400), var(--gold-600))', margin: '0 auto var(--space-4)', borderRadius: '2px' }} />
            <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600, color: '#fff' }}>The <span style={{ fontStyle: 'italic', fontWeight: 300 }}>Hands</span> Behind Your Smile</h2>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            {team.map(member => (
              <div key={member.name} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 'var(--radius-2xl)', overflow: 'hidden', maxWidth: '420px', width: '100%' }}>
                <div style={{ height: '300px', background: `url(${member.image}) center/cover`, position: 'relative' }}>
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(26,20,8,0.8) 0%, transparent 60%)' }} />
                </div>
                <div style={{ padding: 'var(--space-8)' }}>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-2xl)', fontWeight: 600, color: '#fff', marginBottom: 'var(--space-1)' }}>{member.name}</h3>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--gold-400)', marginBottom: 'var(--space-4)' }}>{member.title}</p>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'rgba(255,255,255,0.5)', marginBottom: 'var(--space-5)', lineHeight: 1.6 }}>{member.credentials}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
                    {member.specialties.map(s => (
                      <span key={s} style={{ padding: '4px 12px', background: 'rgba(201,160,48,0.12)', border: '1px solid rgba(201,160,48,0.2)', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', color: 'var(--gold-400)' }}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ background: 'var(--ivory-100)', textAlign: 'center' }}>
        <div className="container">
          <span className="section-label">Get Started</span>
          <div className="gold-line" style={{ margin: '0 auto var(--space-4)' }} />
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 600, color: 'var(--charcoal-900)', marginBottom: 'var(--space-4)' }}>
            Ready to Experience the <span style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--gold-600)' }}>Difference</span>?
          </h2>
          <p style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 300, color: 'var(--charcoal-500)', fontSize: 'var(--text-lg)', marginBottom: 'var(--space-8)', maxWidth: '480px', margin: '0 auto var(--space-8)' }}>
            Book your appointment today and discover why Saynes-Soriano is Alcala's most trusted dental clinic.
          </p>
          <Link to="/book" className="btn btn-primary btn-lg">Book Appointment <ArrowRight size={18} /></Link>
        </div>
      </section>
    </div>
  );
}
