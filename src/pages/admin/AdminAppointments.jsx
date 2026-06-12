import { useState, useEffect } from 'react';
import { Search, Calendar, RefreshCw, Trash2, X } from 'lucide-react';
import { supabase } from '../../lib/supabase.js';

const statusColors = {
  pending: { badge: 'badge-pending', label: 'Pending' },
  confirmed: { badge: 'badge-confirmed', label: 'Confirmed' },
  completed: { badge: 'badge-completed', label: 'Completed' },
  cancelled: { badge: 'badge-cancelled', label: 'Cancelled' },
};

const nextStatuses = {
  pending: ['confirmed', 'cancelled'],
  confirmed: ['completed', 'cancelled'],
  completed: [],
  cancelled: ['pending'],
};

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [updating, setUpdating] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [selected, setSelected] = useState(null);

  const fetchAppointments = async () => {
    setLoading(true);
    const { data } = await supabase.from('appointments').select('*').order('preferred_date', { ascending: false }).order('created_at', { ascending: false });
    if (data) setAppointments(data);
    setLoading(false);
  };

  useEffect(() => { fetchAppointments(); }, []);

  const filtered = appointments.filter(a => {
    const matchStatus = statusFilter === 'all' || a.status === statusFilter;
    const q = search.toLowerCase();
    return matchStatus && (a.patient_name.toLowerCase().includes(q) || a.phone.includes(q) || a.service_name.toLowerCase().includes(q) || a.email.toLowerCase().includes(q));
  });

  const updateStatus = async (id, status) => {
    setUpdating(id);
    await supabase.from('appointments').update({ status }).eq('id', id);
    setAppointments(prev => prev.map(a => a.id === id ? { ...a, status } : a));
    if (selected?.id === id) setSelected(prev => prev ? { ...prev, status } : null);
    setUpdating(null);
  };

  const deleteAppointment = async (id) => {
    if (!confirm('Delete this appointment? This cannot be undone.')) return;
    setDeleting(id);
    await supabase.from('appointments').delete().eq('id', id);
    setAppointments(prev => prev.filter(a => a.id !== id));
    if (selected?.id === id) setSelected(null);
    setDeleting(null);
  };

  const counts = { all: appointments.length, pending: appointments.filter(a => a.status === 'pending').length, confirmed: appointments.filter(a => a.status === 'confirmed').length, completed: appointments.filter(a => a.status === 'completed').length, cancelled: appointments.filter(a => a.status === 'cancelled').length };

  return (
    <div style={{ padding: 'var(--space-8)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-6)', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--charcoal-900)' }}>Appointments</h1>
          <p style={{ color: 'var(--charcoal-400)', fontSize: 'var(--text-sm)' }}>Manage and track all appointment requests</p>
        </div>
        <button className="btn btn-ghost btn-sm" onClick={fetchAppointments} style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap', marginBottom: 'var(--space-5)' }}>
        {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map(s => (
          <button key={s} onClick={() => setStatusFilter(s)} style={{ padding: '6px 14px', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', fontWeight: 500, border: '1.5px solid', cursor: 'pointer', fontFamily: 'var(--font-sans)', background: statusFilter === s ? 'var(--charcoal-800)' : 'transparent', borderColor: statusFilter === s ? 'var(--charcoal-800)' : 'var(--charcoal-200)', color: statusFilter === s ? '#fff' : 'var(--charcoal-600)', transition: 'all var(--transition-fast)' }}>
            {s === 'all' ? 'All' : statusColors[s].label} <span style={{ opacity: 0.7 }}>({counts[s]})</span>
          </button>
        ))}
      </div>

      <div style={{ position: 'relative', maxWidth: '360px', marginBottom: 'var(--space-5)' }}>
        <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--charcoal-400)' }} />
        <input className="form-control" placeholder="Search by name, phone, or service..." value={search} onChange={e => setSearch(e.target.value)} style={{ paddingLeft: '36px' }} />
      </div>

      {loading ? <div className="loading-center"><div className="spinner" /></div> : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead><tr><th>Patient</th><th>Service</th><th>Date & Time</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={5} style={{ textAlign: 'center', padding: 'var(--space-10)', color: 'var(--charcoal-400)' }}>
                  <Calendar size={28} style={{ margin: '0 auto var(--space-2)', display: 'block', opacity: 0.4 }} />No appointments found
                </td></tr>
              ) : filtered.map(apt => (
                <tr key={apt.id} style={{ cursor: 'pointer' }} onClick={() => setSelected(apt)}>
                  <td><div style={{ fontWeight: 500, color: 'var(--charcoal-800)' }}>{apt.patient_name}</div><div style={{ fontSize: 'var(--text-xs)', color: 'var(--charcoal-400)' }}>{apt.phone}</div>{apt.email && <div style={{ fontSize: 'var(--text-xs)', color: 'var(--charcoal-400)' }}>{apt.email}</div>}</td>
                  <td style={{ color: 'var(--charcoal-600)', fontSize: 'var(--text-sm)' }}>{apt.service_name || '—'}</td>
                  <td><div style={{ fontSize: 'var(--text-sm)', fontWeight: 500 }}>{apt.preferred_date}</div><div style={{ fontSize: 'var(--text-xs)', color: 'var(--charcoal-400)' }}>{apt.preferred_time}</div></td>
                  <td><span className={`badge ${statusColors[apt.status].badge}`}>{statusColors[apt.status].label}</span></td>
                  <td onClick={e => e.stopPropagation()}>
                    <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                      {nextStatuses[apt.status].map(ns => (
                        <button key={ns} onClick={() => updateStatus(apt.id, ns)} disabled={updating === apt.id} className="btn btn-sm"
                          style={{ background: ns==='confirmed'?'var(--info-50)':ns==='completed'?'var(--success-50)':ns==='cancelled'?'var(--error-50)':'var(--warning-50)', color: ns==='confirmed'?'var(--info-700)':ns==='completed'?'var(--success-700)':ns==='cancelled'?'var(--error-700)':'var(--warning-700)', border: '1px solid currentColor', borderRadius: 'var(--radius-full)', padding: '3px 10px', fontSize: 'var(--text-xs)' }}>
                          {updating === apt.id ? '...' : statusColors[ns].label}
                        </button>
                      ))}
                      <button onClick={() => deleteAppointment(apt.id)} disabled={deleting === apt.id} style={{ background: 'none', border: 'none', color: 'var(--charcoal-300)', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center' }}
                        onMouseEnter={e => (e.currentTarget.style.color = 'var(--error-500)')}
                        onMouseLeave={e => (e.currentTarget.style.color = 'var(--charcoal-300)')}
                      ><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <div onClick={() => setSelected(null)} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 200, display: 'flex', justifyContent: 'flex-end' }}>
          <div onClick={e => e.stopPropagation()} style={{ width: '380px', maxWidth: '100vw', background: '#fff', height: '100vh', overflowY: 'auto', padding: 'var(--space-6)', boxShadow: 'var(--shadow-xl)', animation: 'slideIn 0.25s ease' }}>
            <style>{`@keyframes slideIn{from{transform:translateX(100%)}to{transform:translateX(0)}}`}</style>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-6)' }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-2xl)', fontWeight: 600 }}>Appointment Details</h2>
              <button onClick={() => setSelected(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--charcoal-400)' }}><X size={20} /></button>
            </div>
            <div style={{ display: 'flex', marginBottom: 'var(--space-5)' }}><span className={`badge ${statusColors[selected.status].badge}`}>{statusColors[selected.status].label}</span></div>
            {[{ label: 'Patient Name', value: selected.patient_name },{ label: 'Phone', value: selected.phone||'—' },{ label: 'Email', value: selected.email||'—' },{ label: 'Service', value: selected.service_name||'—' },{ label: 'Preferred Date', value: selected.preferred_date },{ label: 'Preferred Time', value: selected.preferred_time },{ label: 'Notes', value: selected.notes||'None' },{ label: 'Submitted', value: new Date(selected.created_at).toLocaleString() }].map(row => (
              <div key={row.label} style={{ marginBottom: 'var(--space-4)' }}>
                <div style={{ fontSize: 'var(--text-xs)', color: 'var(--charcoal-400)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '4px' }}>{row.label}</div>
                <div style={{ fontSize: 'var(--text-sm)', color: 'var(--charcoal-800)', fontWeight: 500 }}>{row.value}</div>
              </div>
            ))}
            <div style={{ paddingTop: 'var(--space-5)', borderTop: '1px solid var(--ivory-200)' }}>
              <div style={{ fontSize: 'var(--text-xs)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--charcoal-400)', marginBottom: 'var(--space-3)' }}>Update Status</div>
              <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
                {nextStatuses[selected.status].map(ns => (
                  <button key={ns} onClick={() => updateStatus(selected.id, ns)} className="btn btn-sm btn-ghost">{statusColors[ns].label}</button>
                ))}
                {nextStatuses[selected.status].length === 0 && <span style={{ fontSize: 'var(--text-sm)', color: 'var(--charcoal-400)' }}>No further actions</span>}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
