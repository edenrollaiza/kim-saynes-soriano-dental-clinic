import { useState, useEffect } from 'react';
import { Plus, Trash2, X, Save, Edit3, Eye, EyeOff, Scissors } from 'lucide-react';
import { supabase } from '../../lib/supabase.js';

const emptyService = {
  name: '',
  description: '',
  price_range: '',
  duration: '',
  category: 'General',
  is_active: true,
  sort_order: 0,
};

const categories = [
  'Preventive', 'Cosmetic', 'Restorative', 'Orthodontics',
  'Oral Surgery', 'Prosthetics', 'General',
];

export default function AdminServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ ...emptyService });
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const fetchServices = async () => {
    setLoading(true);
    const { data } = await supabase.from('services').select('*').order('sort_order');
    if (data) setServices(data);
    setLoading(false);
  };

  useEffect(() => { fetchServices(); }, []);

  const openAdd = () => {
    setForm({ ...emptyService, sort_order: services.length });
    setEditingId(null);
    setError('');
    setShowForm(true);
  };

  const openEdit = (s) => {
    setForm({
      name: s.name,
      description: s.description,
      price_range: s.price_range,
      duration: s.duration,
      category: s.category,
      is_active: s.is_active,
      sort_order: s.sort_order,
    });
    setEditingId(s.id);
    setError('');
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!form.name.trim()) { setError('Service name is required.'); return; }
    setSaving(true);
    setError('');
    try {
      if (editingId) {
        const { error: err } = await supabase.from('services').update(form).eq('id', editingId);
        if (err) throw err;
        setServices(prev => prev.map(s => s.id === editingId ? { ...s, ...form } : s));
      } else {
        const { data, error: err } = await supabase.from('services').insert(form).select().maybeSingle();
        if (err) throw err;
        if (data) setServices(prev => [...prev, data]);
      }
      setShowForm(false);
    } catch (e) {
      setError(e.message ?? 'Failed to save service.');
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (s) => {
    await supabase.from('services').update({ is_active: !s.is_active }).eq('id', s.id);
    setServices(prev => prev.map(item => item.id === s.id ? { ...item, is_active: !s.is_active } : item));
  };

  const handleDelete = async (id, name) => {
    if (!confirm(`Delete service "${name}"?`)) return;
    await supabase.from('services').delete().eq('id', id);
    setServices(prev => prev.filter(s => s.id !== id));
  };

  const byCategory = services.reduce((acc, s) => {
    if (!acc[s.category]) acc[s.category] = [];
    acc[s.category].push(s);
    return acc;
  }, {});

  return (
    <div style={{ padding: 'var(--space-8)' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-6)', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
        <div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--charcoal-900)' }}>
            Services
          </h1>
          <p style={{ color: 'var(--charcoal-400)', fontSize: 'var(--text-sm)' }}>
            {services.filter(s => s.is_active).length} active of {services.length} total services
          </p>
        </div>
        <button className="btn btn-primary btn-sm" onClick={openAdd}>
          <Plus size={14} /> Add Service
        </button>
      </div>

      {loading ? (
        <div className="loading-center"><div className="spinner" /></div>
      ) : services.length === 0 ? (
        <div style={{ textAlign: 'center', padding: 'var(--space-16)', color: 'var(--charcoal-400)' }}>
          <Scissors size={32} style={{ margin: '0 auto var(--space-3)', display: 'block', opacity: 0.4 }} />
          <p>No services yet. Add your first service!</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
          {Object.entries(byCategory).map(([cat, items]) => (
            <div key={cat}>
              <h3
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: 'var(--text-xs)',
                  fontWeight: 600,
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                  color: 'var(--charcoal-400)',
                  marginBottom: 'var(--space-3)',
                  paddingBottom: 'var(--space-2)',
                  borderBottom: '1px solid var(--ivory-200)',
                }}
              >
                {cat}
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: 'var(--space-4)' }}>
                {items.map(s => (
                  <div
                    key={s.id}
                    style={{
                      background: '#fff',
                      border: `1px solid ${s.is_active ? 'var(--ivory-200)' : 'var(--charcoal-100)'}`,
                      borderRadius: 'var(--radius-xl)',
                      padding: 'var(--space-5)',
                      boxShadow: 'var(--shadow-xs)',
                      opacity: s.is_active ? 1 : 0.65,
                      transition: 'opacity var(--transition-base)',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 'var(--space-3)' }}>
                      <h4 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--charcoal-900)', flex: 1, marginRight: 'var(--space-3)' }}>
                        {s.name}
                      </h4>
                      <span
                        style={{
                          padding: '2px 8px',
                          borderRadius: 'var(--radius-full)',
                          fontSize: 'var(--text-xs)',
                          fontWeight: 500,
                          background: s.is_active ? 'var(--success-50)' : 'var(--charcoal-100)',
                          color: s.is_active ? 'var(--success-700)' : 'var(--charcoal-500)',
                          flexShrink: 0,
                        }}
                      >
                        {s.is_active ? 'Active' : 'Hidden'}
                      </span>
                    </div>
                    <p style={{ fontSize: 'var(--text-xs)', color: 'var(--charcoal-500)', lineHeight: 1.6, marginBottom: 'var(--space-3)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {s.description}
                    </p>
                    <div style={{ display: 'flex', gap: 'var(--space-4)', fontSize: 'var(--text-xs)', color: 'var(--charcoal-500)', marginBottom: 'var(--space-4)' }}>
                      <span style={{ color: 'var(--gold-600)', fontWeight: 600 }}>{s.price_range}</span>
                      <span>• {s.duration}</span>
                    </div>
                    <div style={{ display: 'flex', gap: 'var(--space-2)', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--ivory-200)' }}>
                      <button
                        onClick={() => openEdit(s)}
                        className="btn btn-ghost btn-sm"
                        style={{ flex: 1, justifyContent: 'center' }}
                      >
                        <Edit3 size={12} /> Edit
                      </button>
                      <button
                        onClick={() => toggleActive(s)}
                        className="btn btn-ghost btn-sm"
                        style={{ flex: 1, justifyContent: 'center' }}
                      >
                        {s.is_active ? <EyeOff size={12} /> : <Eye size={12} />}
                        {s.is_active ? 'Hide' : 'Show'}
                      </button>
                      <button
                        onClick={() => handleDelete(s.id, s.name)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--charcoal-300)', padding: '6px', display: 'flex', alignItems: 'center', transition: 'color var(--transition-fast)' }}
                        onMouseEnter={e => (e.currentTarget.style.color = 'var(--error-500)')}
                        onMouseLeave={e => (e.currentTarget.style.color = 'var(--charcoal-300)')}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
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
              maxWidth: '560px',
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: 'var(--shadow-xl)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--space-6)' }}>
              <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-2xl)', fontWeight: 600 }}>
                {editingId ? 'Edit Service' : 'Add Service'}
              </h2>
              <button onClick={() => setShowForm(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--charcoal-400)' }}>
                <X size={20} />
              </button>
            </div>

            {error && <div className="alert alert-error" style={{ marginBottom: 'var(--space-4)' }}>{error}</div>}

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
              <div style={{ gridColumn: '1 / -1' }}>
                <label className="form-label">Service Name <span className="required">*</span></label>
                <input className="form-control" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="e.g. Teeth Whitening" />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label className="form-label">Description</label>
                <textarea className="form-control" rows={3} value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} placeholder="Describe the service..." style={{ resize: 'vertical' }} />
              </div>
              <div>
                <label className="form-label">Category</label>
                <select className="form-control" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="form-label">Price Range</label>
                <input className="form-control" value={form.price_range} onChange={e => setForm(p => ({ ...p, price_range: e.target.value }))} placeholder="e.g. ₱1,500 – ₱3,000" />
              </div>
              <div>
                <label className="form-label">Duration</label>
                <input className="form-control" value={form.duration} onChange={e => setForm(p => ({ ...p, duration: e.target.value }))} placeholder="e.g. 60–90 minutes" />
              </div>
              <div>
                <label className="form-label">Sort Order</label>
                <input className="form-control" type="number" min={0} value={form.sort_order} onChange={e => setForm(p => ({ ...p, sort_order: parseInt(e.target.value) || 0 }))} />
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={form.is_active}
                    onChange={e => setForm(p => ({ ...p, is_active: e.target.checked }))}
                    style={{ width: '16px', height: '16px', accentColor: 'var(--gold-500)' }}
                  />
                  <span className="form-label" style={{ margin: 0 }}>Show on public website</span>
                </label>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'var(--space-6)' }}>
              <button className="btn btn-ghost" onClick={() => setShowForm(false)} style={{ flex: 1 }}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave} disabled={saving} style={{ flex: 2 }}>
                {saving ? 'Saving...' : <><Save size={14} /> {editingId ? 'Save Changes' : 'Add Service'}</>}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
