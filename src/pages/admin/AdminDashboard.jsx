import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Users, Clock, CheckCircle, TrendingUp, ArrowRight, AlertCircle } from 'lucide-react';
import { supabase } from '../../lib/supabase.js';

const statusColors = {
  pending: 'badge-pending',
  confirmed: 'badge-confirmed',
  completed: 'badge-completed',
  cancelled: 'badge-cancelled',
};
const statusLabels = { pending: 'Pending', confirmed: 'Confirmed', completed: 'Completed', cancelled: 'Cancelled' };

export default function AdminDashboard() {
  const [stats, setStats] = useState({ totalAppointments: 0, pendingAppointments: 0, confirmedAppointments: 0, totalPatients: 0, unreadMessages: 0 });
  const [recentAppointments, setRecentAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const [apptRes, patRes, msgRes, recentRes] = await Promise.all([
        supabase.from('appointments').select('status, preferred_date'),
        supabase.from('patients').select('id', { count: 'exact', head: true }),
        supabase.from('contact_submissions').select('id', { count: 'exact', head: true }).eq('is_read', false),
        supabase.from('appointments').select('*').order('created_at', { ascending: false }).limit(5),
      ]);
      const appointments = apptRes.data ?? [];
      setStats({
        totalAppointments: appointments.length,
        pendingAppointments: appointments.filter(a => a.status === 'pending').length,
        confirmedAppointments: appointments.filter(a => a.status === 'confirmed').length,
        totalPatients: patRes.count ?? 0,
        unreadMessages: msgRes.count ?? 0,
      });
      if (recentRes.data) setRecentAppointments(recentRes.data);
      setLoading(false);
    };
    fetchData();
  }, []);

  const statCards = [
    { label: 'Total Appointments', value: stats.totalAppointments, icon: Calendar, color: 'var(--gold-500)', bg: 'var(--gold-50)', to: '/admin/appointments' },
    { label: 'Pending Review', value: stats.pendingAppointments, icon: Clock, color: 'var(--warning-500)', bg: 'var(--warning-50)', to: '/admin/appointments', alert: stats.pendingAppointments > 0 },
    { label: 'Confirmed', value: stats.confirmedAppointments, icon: CheckCircle, color: 'var(--info-500)', bg: 'var(--info-50)', to: '/admin/appointments' },
    { label: 'Total Patients', value: stats.totalPatients, icon: Users, color: 'var(--success-500)', bg: 'var(--success-50)', to: '/admin/patients' },
  ];

  return (
    <div style={{ padding: 'var(--space-8)' }}>
      <div style={{ marginBottom: 'var(--space-8)' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--charcoal-900)', marginBottom: 'var(--space-1)' }}>Dashboard</h1>
        <p style={{ color: 'var(--charcoal-400)', fontSize: 'var(--text-sm)' }}>Welcome back. Here's an overview of your clinic.</p>
      </div>

      {stats.pendingAppointments > 0 && (
        <div className="alert alert-warning" style={{ marginBottom: 'var(--space-6)' }}>
          <AlertCircle size={16} />
          <span><strong>{stats.pendingAppointments}</strong> appointment{stats.pendingAppointments !== 1 ? 's' : ''} waiting for review.{' '}
            <Link to="/admin/appointments" style={{ color: 'inherit', fontWeight: 600, textDecoration: 'underline' }}>Review now →</Link>
          </span>
        </div>
      )}

      {stats.unreadMessages > 0 && (
        <div className="alert alert-warning" style={{ marginBottom: 'var(--space-6)' }}>
          <AlertCircle size={16} />
          <span><strong>{stats.unreadMessages}</strong> unread contact message{stats.unreadMessages !== 1 ? 's' : ''}.</span>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-5)', marginBottom: 'var(--space-8)' }}>
        {loading ? Array(4).fill(0).map((_, i) => <div key={i} style={{ height: '120px', background: 'var(--charcoal-100)', borderRadius: 'var(--radius-xl)', animation: 'pulse 1.5s ease infinite' }} />) : statCards.map(card => (
          <Link key={card.label} to={card.to} style={{ background: '#fff', border: '1px solid var(--ivory-200)', borderRadius: 'var(--radius-xl)', padding: 'var(--space-6)', boxShadow: 'var(--shadow-sm)', textDecoration: 'none', display: 'block', transition: 'all var(--transition-base)', position: 'relative' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)'; }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}
          >
            {card.alert && <div style={{ position: 'absolute', top: '-6px', right: '-6px', width: '14px', height: '14px', background: 'var(--error-500)', borderRadius: '50%', border: '2px solid #fff' }} />}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-3)' }}>
              <div style={{ width: '40px', height: '40px', background: card.bg, borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <card.icon size={18} style={{ color: card.color }} />
              </div>
              <TrendingUp size={14} style={{ color: 'var(--charcoal-300)' }} />
            </div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-3xl)', fontWeight: 700, color: 'var(--charcoal-900)', lineHeight: 1, marginBottom: 'var(--space-1)' }}>{card.value}</div>
            <div style={{ fontSize: 'var(--text-xs)', color: 'var(--charcoal-500)', fontWeight: 500 }}>{card.label}</div>
          </Link>
        ))}
      </div>

      <div style={{ background: '#fff', border: '1px solid var(--ivory-200)', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-sm)' }}>
        <div style={{ padding: 'var(--space-5) var(--space-6)', borderBottom: '1px solid var(--ivory-200)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-xl)', fontWeight: 600, color: 'var(--charcoal-900)' }}>Recent Appointments</h2>
          <Link to="/admin/appointments" style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: 'var(--text-xs)', color: 'var(--gold-600)', fontWeight: 500 }}>View All <ArrowRight size={14} /></Link>
        </div>
        {loading ? <div className="loading-center"><div className="spinner" /></div> : recentAppointments.length === 0 ? (
          <div style={{ padding: 'var(--space-10)', textAlign: 'center', color: 'var(--charcoal-400)' }}>
            <Calendar size={32} style={{ margin: '0 auto var(--space-3)', display: 'block', opacity: 0.4 }} />
            <p style={{ fontSize: 'var(--text-sm)' }}>No appointments yet.</p>
          </div>
        ) : (
          <div className="table-wrapper" style={{ boxShadow: 'none', border: 'none', borderRadius: 0 }}>
            <table className="data-table">
              <thead><tr><th>Patient</th><th>Service</th><th>Date & Time</th><th>Status</th></tr></thead>
              <tbody>
                {recentAppointments.map(apt => (
                  <tr key={apt.id}>
                    <td><div style={{ fontWeight: 500, color: 'var(--charcoal-800)' }}>{apt.patient_name}</div><div style={{ fontSize: 'var(--text-xs)', color: 'var(--charcoal-400)' }}>{apt.phone}</div></td>
                    <td style={{ color: 'var(--charcoal-600)' }}>{apt.service_name || '—'}</td>
                    <td><div style={{ fontSize: 'var(--text-sm)' }}>{apt.preferred_date}</div><div style={{ fontSize: 'var(--text-xs)', color: 'var(--charcoal-400)' }}>{apt.preferred_time}</div></td>
                    <td><span className={`badge ${statusColors[apt.status]}`}>{statusLabels[apt.status]}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <style>{`@keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.5} }`}</style>
    </div>
  );
}
