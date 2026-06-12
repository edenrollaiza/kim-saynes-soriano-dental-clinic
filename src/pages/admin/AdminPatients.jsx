import { useState, useEffect } from 'react';
import { Search, UserPlus, Trash2, X, Users, Edit3, Save } from 'lucide-react';
import { supabase } from '../../lib/supabase.js';

const emptyPatient = {
  full_name: '',
  email: '',
  phone: '',
  address: '',
  date_of_birth: null,
  notes: '',
};

export default function AdminPatients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ ...emptyPatient });
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchPatients = async () => {
    setLoading(true);
    const { data } = await supabase.from('patients').select('*').order('created_at', { ascending: false });
    if (data) setPatients(data);
    setLoading(false);
  };

  useEffect(() => { fetchPatients(); }, []);

  const filtered = patients.filter(p => {
    const q = search.toLowerCase();
    return p.full_name.toLowerCase().includes(q) || p.email.toLowerCase().includes(q) || p.phone.includes(q);
  });

  const openAdd = () => {
    setForm({ ...emptyPatient });
    setEditingId(null);
    setError('');
    setShowForm(true);
  };

  const openEdit = (p) => {
    setForm({
      full_name: p.full_name,
      email: p.email,
      phone: p.phone,
      address: p.address,
      date_of_birth: p.date_of_birth,
      notes: p.notes,
    });
    setEditingId(p.id);
    setError('');
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!form.full_name.trim()) { setError('Full name is required.'); return; }
    setSaving(true);
    setError('');
    try {
      if (editingId) {
        const { error: err } = await supabase.from('patients').update(form).eq('id', editingId);
        if (err) throw err;
        setPatients(prev => prev.map(p => p.id === editingId ? { ...p, ...form } : p));
      } else {
        const { data, error: err } = await supabase.from('patients').insert(form).select().maybeSingle();
        if (err) throw err;
        if (data) setPatients(prev => [data, ...prev]);
      }
      setShowForm(false);
    } catch (e) {
      setError(e.message ?? 'Failed to save patient.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete patient "${name}"? This cannot be undone.`)) return;
    await supabase.from('patients').delete().eq('id', id);
    setPatients(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div style={{ padding: 'var(--space-8)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-6)', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--charcoal-900)' }}>
            Patients
          </h1>
          <p style={{ color: 'var(--charcoal-400)', fontSize: 'var(--text-sm)' }}>
            {patients.length} patient{patients.length !== 1 ? 's' : ''} in the system
          </p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={openAdd}>
          <UserPlus size={14} /> Add Patient
        </button>
      </div>

      <div style={{ position: 'relative', maxWidth: '360px', marginBottom: 'var(--space-5)' }}>
        <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--charcoal-400)' }} />
        <input
          className="form-control"
          placeholder="Search by name, email, or phone..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ paddingLeft: '36px' }}
        />
      </div>

      {loading ? (
        <div className="loading-center"><div className="spinner" /></div>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>Patient</th>
                <th>Phone</th>
                <th>Date of Birth</th>
                <th>Address</th>
                <th>Registered</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', padding: 'var(--space-10)', color: 'var(--charcoal-400)' }}>
                    <Users size={28} style={{ margin: '0 auto var(--space-2)', display: 'block', opacity: 0.4 }} />
                    {search ? 'No patients match your search.' : 'No patients yet. Add your first patient!'}
                  </td>
                </tr>
              ) : filtered.map(p => (
                <tr key={p.id}>
                  <td>
                    <div style={{ fontWeight: 500, color: 'var(--charcoal-800)' }}>{p.full_name}</div>
                    {p.email && <div style={{ fontSize: 'var(--text-xs)', color: 'var(--charcoal-400)' }}>{p.email}</div>}
                  </td>
                  <td style={{ fontSize: 'var(--text-sm)', color: 'var(--charcoal-600)' }}>{p.phone || '—'}</td>
                  <td style={{ fontSize: 'var(--text-sm)', color: 'var(--charcoal-600)' }}>{p.date_of_birth || '—'}</td>
                  <td style={{ fontSize: 'var(--text-sm)', color: 'var(--charcoal-600)', maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.address || '—'}</td>
                  <td style={{ fontSize: 'var(--text-xs)', color: 'var(--charcoal-400)' }}>{new Date(p.created_at).toLocaleDateString()}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
                      <button
                        onClick={() => openEdit(p)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--charcoal-400)', padding: '4px', transition: 'color var(--transition-fast)', display: 'flex' }}
                        onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold-500)')}
                        onMouseLeave={e => (e.currentTarget.style.color = 'var(--charcoal-400)')}
                      >
                        <Edit3 size={14} />
                      </button>
                      <button
                        onClick={() => handleDelete(p.id, p.full_name)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--charcoal-300)', padding: '4px', transition: 'color var(--transition-fast)', display: 'flex' }}
                        onMouseEnter={e => (e.currentTarget.style.color = 'var(--error-500)')}
                        onMouseLeave={e => (e.currentTarget.style.color = 'var(--charcoal-300)')}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showForm && (
        <div
          onClick={() => setShowForm(false)}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-8)' }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: '#fff',
              borderRadius: 'var(--radius-2xl)',
              padding: 'var(--space-8)',
              width: '100%',
              maxWidth: '520px',
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: 'var(--shadow-xl)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-6)' }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-2xl)', fontWeight: 600 }}>
                {editingId ? 'Edit Patient' : 'Add Patient'}
              </h2>
              <button onClick={() => setShowForm(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--charcoal-400)' }}>
                <X size={20} />
              </button>
            </div>

            {error && <div className="alert alert-error" style={{ marginBottom: 'var(--space-4)' }}>{error}</div>}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
              <div style={{ gridColumn: '1 / -1' }}>
                <label className="form-label">Full Name <span className="required">*</span></label>
                <input className="form-control" value={form.full_name} onChange={e => setForm(p => ({ ...p, full_name: e.target.value }))} placeholder="Patient's full name" />
              </div>
              <div>
                <label className="form-label">Email</label>
                <input className="form-control" type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="Email address" />
              </div>
              <div>
                <label className="form-label">Phone</label>
                <input className="form-control" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="Phone number" />
              </div>
              <div>
                <label className="form-label">Date of Birth</label>
                <input className="form-control" type="date" value={form.date_of_birth ?? ''} onChange={e => setForm(p => ({ ...p, date_of_birth: e.target.value || null }))} />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label className="form-label">Address</label>
                <input className="form-control" value={form.address} onChange={e => setForm(p => ({ ...p, address: e.target.value }))} placeholder="Home address" />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label className="form-label">Notes</label>
                <textarea className="form-control" rows={3} value={form.notes} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} placeholder="Medical notes, allergies, special needs..." style={{ resize: 'vertical' }} />
              </div>
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-6)' }}>
              <button className="btn btn-ghost" onClick={() => setShowForm(false)} style={{ flex: 1 }}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave} disabled={saving} style={{ flex: 2 }}>
                {saving ? 'Saving...' : <><Save size={14} /> {editingId ? 'Save Changes' : 'Add Patient'}</>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
