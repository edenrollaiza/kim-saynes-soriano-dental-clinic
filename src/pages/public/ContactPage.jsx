import { useState } from 'react';
import { MapPin, Clock, Mail, Send, CheckCircle, Phone } from 'lucide-react';
import { supabase } from '../../lib/supabase.js';

const contactInfo = [
  { icon: MapPin, title: 'Our Location', lines: ['Kayaban Bldg., Poblacion East,', 'Alcala, Pangasinan 2425'] },
  { icon: Clock, title: 'Clinic Hours', lines: ['Monday – Saturday: 8:30 AM – 4:00 PM', 'Sunday: By Appointment Only'] },
  { icon: Mail, title: 'Email Us', lines: ['saynessorianodentalclinic@gmail.com'] },
  { icon: Phone, title: 'Follow Us', lines: ['Facebook: @saynessorianodentalclinic', '#alcaladentalclinic'] },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.message.trim()) { setError('Name and message are required.'); return; }
    setLoading(true);
    try {
      const { error: dbError } = await supabase.from('contact_submissions').insert({ name: form.name, email: form.email, phone: form.phone, message: form.message });
      if (dbError) throw dbError;
      setSuccess(true);
    } catch (e) {
      setError(e.message ?? 'Failed to send. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="page-hero-label">Get In Touch</span>
          <h1 className="page-hero-title"><span style={{ fontStyle: 'italic', fontWeight: 300 }}>Contact</span> Us</h1>
          <p className="page-hero-subtitle" style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 300 }}>We'd love to hear from you. Reach out with questions, feedback, or to schedule a visit.</p>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--ivory-50)' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 'var(--space-12)', alignItems: 'start' }} className="contact-grid">
            <div>
              <span className="section-label">Find Us</span>
              <div className="gold-line" />
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 600, color: 'var(--charcoal-900)', marginBottom: 'var(--space-6)', lineHeight: 1.2 }}>
                Visit <span style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--gold-600)' }}>Saynes-Soriano</span> Dental Clinic
              </h2>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--charcoal-500)', lineHeight: 1.8, marginBottom: 'var(--space-8)' }}>
                Conveniently located in Poblacion East, Alcala, Pangasinan. <span style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 400, color: 'var(--charcoal-700)' }}>Walk-ins are welcome</span> during clinic hours!
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
                {contactInfo.map(info => (
                  <div key={info.title} style={{ display: 'flex', gap: 'var(--space-4)', padding: 'var(--space-5)', background: '#fff', border: '1px solid var(--ivory-200)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-xs)' }}>
                    <div style={{ width: '44px', height: '44px', background: 'linear-gradient(135deg, var(--gold-100), var(--ivory-200))', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <info.icon size={18} style={{ color: 'var(--gold-600)' }} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', color: 'var(--charcoal-800)', marginBottom: '4px' }}>{info.title}</div>
                      {info.lines.map(line => <div key={line} style={{ fontSize: 'var(--text-sm)', color: 'var(--charcoal-500)' }}>{line}</div>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: '#fff', borderRadius: 'var(--radius-2xl)', padding: 'clamp(var(--space-6), 5vw, var(--space-10))', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--ivory-200)' }}>
              {success ? (
                <div style={{ textAlign: 'center', padding: 'var(--space-8) 0' }}>
                  <div style={{ width: '64px', height: '64px', background: 'linear-gradient(135deg, var(--gold-400), var(--gold-700))', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-5)' }}>
                    <CheckCircle size={30} style={{ color: '#fff' }} />
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-2xl)', fontWeight: 600, color: 'var(--charcoal-900)', marginBottom: 'var(--space-3)' }}>Message Sent!</h3>
                  <p style={{ color: 'var(--charcoal-500)', lineHeight: 1.7, marginBottom: 'var(--space-6)' }}>Thank you for reaching out, <strong>{form.name}</strong>! We'll get back to you as soon as possible.</p>
                  <button className="btn btn-outline" onClick={() => { setSuccess(false); setForm({ name: '', email: '', phone: '', message: '' }); }}>Send Another Message</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <div style={{ marginBottom: 'var(--space-6)' }}>
                    <span className="section-label">Message Us</span>
                    <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-2xl)', fontWeight: 600, color: 'var(--charcoal-900)' }}>Send a Message</h3>
                  </div>
                  {error && <div className="alert alert-error" style={{ marginBottom: 'var(--space-5)' }}>{error}</div>}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
                    <div style={{ gridColumn: '1 / -1' }}>
                      <label className="form-label">Full Name <span className="required">*</span></label>
                      <input className="form-control" placeholder="Your name" value={form.name} onChange={e => handleChange('name', e.target.value)} />
                    </div>
                    <div>
                      <label className="form-label">Email</label>
                      <input className="form-control" type="email" placeholder="your@email.com" value={form.email} onChange={e => handleChange('email', e.target.value)} />
                    </div>
                    <div>
                      <label className="form-label">Phone</label>
                      <input className="form-control" placeholder="09XX XXX XXXX" value={form.phone} onChange={e => handleChange('phone', e.target.value)} />
                    </div>
                    <div style={{ gridColumn: '1 / -1' }}>
                      <label className="form-label">Message <span className="required">*</span></label>
                      <textarea className="form-control" rows={5} placeholder="How can we help you today?" value={form.message} onChange={e => handleChange('message', e.target.value)} style={{ resize: 'vertical' }} />
                    </div>
                  </div>
                  <button type="submit" className="btn btn-primary" disabled={loading} style={{ marginTop: 'var(--space-6)', width: '100%' }}>
                    {loading ? 'Sending...' : <><Send size={16} /> Send Message</>}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
        <style>{`@media (max-width: 768px) { .contact-grid { grid-template-columns: 1fr !important; } }`}</style>
      </section>

      <section style={{ height: '360px', position: 'relative', overflow: 'hidden' }}>
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3831.558!2d120.4521!3d15.9323!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTXCsDU1JzU2LjMiTiAxMjDCsDI3JzA3LjYiRQ!5e0!3m2!1sen!2sph!4v1234567890" width="100%" height="100%" style={{ border: 0, display: 'block', filter: 'grayscale(30%) contrast(1.05)' }} allowFullScreen loading="lazy" title="Saynes-Soriano Dental Clinic Location" />
        <div style={{ position: 'absolute', bottom: 'var(--space-5)', left: '50%', transform: 'translateX(-50%)', background: 'var(--charcoal-900)', color: '#fff', padding: 'var(--space-3) var(--space-5)', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)', boxShadow: 'var(--shadow-lg)', whiteSpace: 'nowrap' }}>
          <MapPin size={13} style={{ color: 'var(--gold-400)' }} />
          Kayaban Bldg., Poblacion East, Alcala, Pangasinan
        </div>
      </section>
    </div>
  );
}
