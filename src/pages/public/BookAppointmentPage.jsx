import { useState, useEffect } from 'react';
import { Calendar, Clock, User, Mail, Phone, FileText, CheckCircle, ArrowRight } from 'lucide-react';
import { supabase } from '../../lib/supabase.js';

const timeSlots = ['8:30 AM','9:00 AM','9:30 AM','10:00 AM','10:30 AM','11:00 AM','11:30 AM','1:00 PM','1:30 PM','2:00 PM','2:30 PM','3:00 PM','3:30 PM'];

const defaultServices = [
  { id: 'teeth-whitening', name: 'Professional Teeth Whitening', description: 'Brighten your smile safely and effectively with a single in-office whitening session.', category: 'Cosmetic', price_range: '₱2,500 - ₱4,500', duration: '60 min' },
  { id: 'dental-cleaning', name: 'Dental Cleaning & Scaling', description: 'Comprehensive cleaning to remove plaque, tartar, and surface stains for healthier gums.', category: 'Preventive', price_range: '₱800 - ₱1,200', duration: '45 min' },
  { id: 'composite-filling', name: 'Composite Tooth Filling', description: 'Natural-looking tooth-colored fillings for cavities and small restorations.', category: 'Restorative', price_range: '₱1,000 - ₱1,800', duration: '30 min' },
  { id: 'orthodontics', name: 'Clear Aligner Consultation', description: 'Personalized aligner treatment planning for straighter teeth without braces.', category: 'Orthodontics', price_range: '₱1,500 Consultation', duration: '30 min' },
  { id: 'dental-implant', name: 'Dental Implant Consultation', description: 'A complete evaluation for replacing missing teeth with long-lasting dental implants.', category: 'Surgical', price_range: '₱2,000 Consultation', duration: '30 min' },
];

const initialForm = { patient_name: '', email: '', phone: '', service_id: '', preferred_date: '', preferred_time: '', notes: '' };

export default function BookAppointmentPage() {
  const [form, setForm] = useState({ ...initialForm });
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);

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

  const minDate = new Date();
  minDate.setDate(minDate.getDate() + 1);
  const minDateStr = minDate.toISOString().split('T')[0];

  const selectedService = services.find(s => s.id === form.service_id);

  const handleChange = (field, value) => { setForm(prev => ({ ...prev, [field]: value })); setError(''); };

  const validateStep1 = () => { if (!form.patient_name.trim()) return 'Please enter your full name.'; if (!form.phone.trim()) return 'Please enter your phone number.'; return ''; };
  const validateStep2 = () => { if (!form.service_id) return 'Please select a service.'; if (!form.preferred_date) return 'Please choose your preferred date.'; if (!form.preferred_time) return 'Please choose your preferred time.'; return ''; };

  const handleNextStep = () => {
    const err = step === 1 ? validateStep1() : validateStep2();
    if (err) { setError(err); return; }
    setStep(s => s + 1);
    setError('');
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      const { error: dbError } = await supabase.from('appointments').insert({ patient_name: form.patient_name, email: form.email, phone: form.phone, service_id: form.service_id || null, service_name: selectedService?.name ?? '', preferred_date: form.preferred_date, preferred_time: form.preferred_time, notes: form.notes, status: 'pending' });
      if (dbError) throw dbError;
      setSuccess(true);
    } catch (e) {
      setError(e.message ?? 'Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div style={{ minHeight: '100vh', background: 'var(--ivory-50)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-8)' }}>
        <div style={{ maxWidth: '480px', width: '100%', background: '#fff', borderRadius: 'var(--radius-2xl)', padding: 'var(--space-12)', textAlign: 'center', boxShadow: 'var(--shadow-xl)', border: '1px solid var(--ivory-200)' }}>
          <div style={{ width: '72px', height: '72px', background: 'linear-gradient(135deg, var(--gold-400), var(--gold-700))', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto var(--space-6)' }}>
            <CheckCircle size={36} style={{ color: '#fff' }} />
          </div>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--charcoal-900)', marginBottom: 'var(--space-3)' }}>Appointment <span style={{ fontStyle: 'italic', fontWeight: 300, color: 'var(--gold-600)' }}>Requested</span>!</h2>
          <p style={{ color: 'var(--charcoal-500)', lineHeight: 1.7, marginBottom: 'var(--space-6)' }}>Thank you, <strong>{form.patient_name}</strong>! Your appointment request has been received. We'll confirm your booking shortly.</p>
          <div style={{ background: 'var(--ivory-50)', border: '1px solid var(--ivory-200)', borderRadius: 'var(--radius-lg)', padding: 'var(--space-5)', marginBottom: 'var(--space-6)', textAlign: 'left' }}>
            {[{ label: 'Service', value: selectedService?.name }, { label: 'Date', value: form.preferred_date }, { label: 'Time', value: form.preferred_time }, { label: 'Phone', value: form.phone }].map(row => (
              <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', padding: 'var(--space-2) 0', borderBottom: '1px solid var(--ivory-200)', fontSize: 'var(--text-sm)' }}>
                <span style={{ color: 'var(--charcoal-400)' }}>{row.label}</span>
                <span style={{ fontWeight: 500, color: 'var(--charcoal-700)' }}>{row.value}</span>
              </div>
            ))}
          </div>
          <button className="btn btn-primary" onClick={() => { setSuccess(false); setForm(initialForm); setStep(1); }} style={{ width: '100%' }}>Book Another Appointment</button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--ivory-50)', minHeight: '100vh' }}>
      <section className="page-hero">
        <div className="container">
          <span className="page-hero-label">Book Online</span>
          <h1 className="page-hero-title"><span style={{ fontStyle: 'italic', fontWeight: 300 }}>Schedule</span> Your Visit</h1>
          <p className="page-hero-subtitle" style={{ fontFamily: 'var(--font-serif)', fontStyle: 'italic', fontWeight: 300 }}>A few simple steps to secure your appointment at Saynes-Soriano Dental Clinic.</p>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: '760px' }}>
          {/* Steps */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--space-10)', gap: 'var(--space-4)' }}>
            {[{ n: 1, label: 'Your Info' }, { n: 2, label: 'Appointment' }, { n: 3, label: 'Confirm' }].map((s, i) => (
              <div key={s.n} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 'var(--text-sm)', background: step >= s.n ? 'linear-gradient(135deg, var(--gold-400), var(--gold-700))' : 'var(--charcoal-100)', color: step >= s.n ? '#fff' : 'var(--charcoal-400)', transition: 'all var(--transition-base)' }}>
                    {step > s.n ? <CheckCircle size={18} /> : s.n}
                  </div>
                  <span style={{ fontSize: 'var(--text-xs)', color: step >= s.n ? 'var(--gold-600)' : 'var(--charcoal-400)', fontWeight: step >= s.n ? 500 : 400 }}>{s.label}</span>
                </div>
                {i < 2 && <div style={{ flex: 1, height: '2px', background: step > s.n ? 'var(--gold-400)' : 'var(--charcoal-200)', transition: 'background var(--transition-base)', minWidth: '40px' }} />}
              </div>
            ))}
          </div>

          <div style={{ background: '#fff', borderRadius: 'var(--radius-2xl)', padding: 'clamp(var(--space-6), 5vw, var(--space-12))', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--ivory-200)' }}>
            {error && <div className="alert alert-error" style={{ marginBottom: 'var(--space-5)' }}>{error}</div>}

            {step === 1 && (
              <div>
                <div style={{ marginBottom: 'var(--space-8)' }}>
                  <span className="section-label">Step 1</span>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--charcoal-900)' }}>Your <span style={{ fontStyle: 'italic', fontWeight: 300 }}>Information</span></h2>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
                  <div style={{ gridColumn: '1 / -1' }}>
                    <label className="form-label"><span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><User size={14} style={{ color: 'var(--gold-500)' }} /> Full Name <span className="required">*</span></span></label>
                    <input className="form-control" placeholder="e.g. Maria Santos" value={form.patient_name} onChange={e => handleChange('patient_name', e.target.value)} />
                  </div>
                  <div>
                    <label className="form-label"><span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Phone size={14} style={{ color: 'var(--gold-500)' }} /> Phone Number <span className="required">*</span></span></label>
                    <input className="form-control" placeholder="e.g. 09XX XXX XXXX" value={form.phone} onChange={e => handleChange('phone', e.target.value)} />
                  </div>
                  <div>
                    <label className="form-label"><span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Mail size={14} style={{ color: 'var(--gold-500)' }} /> Email Address</span></label>
                    <input className="form-control" type="email" placeholder="your@email.com" value={form.email} onChange={e => handleChange('email', e.target.value)} />
                  </div>
                </div>
                <button className="btn btn-primary" onClick={handleNextStep} style={{ marginTop: 'var(--space-8)', width: '100%' }}>Continue to Appointment Details <ArrowRight size={16} /></button>
              </div>
            )}

            {step === 2 && (
              <div>
                <div style={{ marginBottom: 'var(--space-8)' }}>
                  <span className="section-label">Step 2</span>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--charcoal-900)' }}>Appointment <span style={{ fontStyle: 'italic', fontWeight: 300 }}>Details</span></h2>
                </div>
                <div style={{ display: 'grid', gap: 'var(--space-5)' }}>
                  <div>
                    <label className="form-label">Service <span className="required">*</span></label>
                    <select className="form-control" value={form.service_id} onChange={e => handleChange('service_id', e.target.value)}>
                      <option value="">Select a service...</option>
                      {services.map(s => <option key={s.id} value={s.id}>{s.name} — {s.price_range}</option>)}
                    </select>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-5)' }}>
                    <div>
                      <label className="form-label"><span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Calendar size={14} style={{ color: 'var(--gold-500)' }} /> Preferred Date <span className="required">*</span></span></label>
                      <input className="form-control" type="date" min={minDateStr} value={form.preferred_date} onChange={e => handleChange('preferred_date', e.target.value)} />
                    </div>
                    <div>
                      <label className="form-label"><span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><Clock size={14} style={{ color: 'var(--gold-500)' }} /> Preferred Time <span className="required">*</span></span></label>
                      <select className="form-control" value={form.preferred_time} onChange={e => handleChange('preferred_time', e.target.value)}>
                        <option value="">Select time...</option>
                        {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="form-label"><span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><FileText size={14} style={{ color: 'var(--gold-500)' }} /> Additional Notes</span></label>
                    <textarea className="form-control" rows={3} placeholder="Any concerns, allergies, or special requests..." value={form.notes} onChange={e => handleChange('notes', e.target.value)} style={{ resize: 'vertical' }} />
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-8)' }}>
                  <button className="btn btn-ghost" onClick={() => setStep(1)} style={{ flex: 1 }}>Back</button>
                  <button className="btn btn-primary" onClick={handleNextStep} style={{ flex: 2 }}>Review Appointment <ArrowRight size={16} /></button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div>
                <div style={{ marginBottom: 'var(--space-8)' }}>
                  <span className="section-label">Step 3</span>
                  <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--charcoal-900)' }}>Confirm Your <span style={{ fontStyle: 'italic', fontWeight: 300 }}>Booking</span></h2>
                </div>
                <div style={{ background: 'var(--ivory-50)', border: '1px solid var(--ivory-200)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)', marginBottom: 'var(--space-6)' }}>
                  <div style={{ marginBottom: 'var(--space-4)', paddingBottom: 'var(--space-4)', borderBottom: '1px solid var(--ivory-200)' }}>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--charcoal-400)', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 'var(--space-2)' }}>Patient</div>
                    <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--charcoal-900)' }}>{form.patient_name}</div>
                    <div style={{ fontSize: 'var(--text-sm)', color: 'var(--charcoal-500)' }}>{form.phone}{form.email ? ` • ${form.email}` : ''}</div>
                  </div>
                  {[{ label: 'Service', value: selectedService?.name ?? '—' }, { label: 'Date', value: form.preferred_date }, { label: 'Time', value: form.preferred_time }, { label: 'Estimated Price', value: selectedService?.price_range ?? '—' }].map(row => (
                    <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--space-2) 0', borderBottom: '1px solid var(--ivory-200)', fontSize: 'var(--text-sm)' }}>
                      <span style={{ color: 'var(--charcoal-400)' }}>{row.label}</span>
                      <span style={{ fontWeight: 500, color: 'var(--charcoal-800)' }}>{row.value}</span>
                    </div>
                  ))}
                  {form.notes && <div style={{ marginTop: 'var(--space-3)', fontSize: 'var(--text-sm)', color: 'var(--charcoal-500)' }}><span style={{ fontWeight: 500 }}>Notes: </span>{form.notes}</div>}
                </div>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--charcoal-400)', marginBottom: 'var(--space-6)', lineHeight: 1.6 }}>By submitting, you agree to be contacted by our clinic to confirm your appointment. Appointments are subject to availability.</p>
                <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
                  <button className="btn btn-ghost" onClick={() => setStep(2)} style={{ flex: 1 }}>Back</button>
                  <button className="btn btn-primary" onClick={handleSubmit} disabled={loading} style={{ flex: 2 }}>
                    {loading ? 'Submitting...' : <><CheckCircle size={16} /> Confirm Appointment</>}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div style={{ background: '#fff', border: '1px solid var(--ivory-200)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)', marginTop: 'var(--space-6)', display: 'flex', gap: 'var(--space-4)', alignItems: 'flex-start' }}>
            <div style={{ width: '40px', height: '40px', background: 'var(--gold-50)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Clock size={18} style={{ color: 'var(--gold-600)' }} />
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', color: 'var(--charcoal-800)', marginBottom: '4px' }}>Clinic Hours</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--charcoal-500)', lineHeight: 1.7 }}>
                Monday–Saturday: 8:30 AM – 4:00 PM<br />Sunday: By Appointment Only<br />Location: Kayaban Bldg., Poblacion East, Alcala, Pangasinan 2425
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
