import { useState } from 'react';
import { Save, Eye, EyeOff, Lock, Info } from 'lucide-react';
import { supabase } from '../../lib/supabase.js';

const clinicInfo = {
  name: 'Saynes-Soriano Dental Clinic',
  tagline: 'Gentle Care for Every Smile',
  address: 'Kayaban Bldg., Poblacion East, Alcala, Pangasinan 2425',
  hours_weekday: 'Monday–Saturday: 8:30 AM – 4:00 PM',
  hours_sunday: 'Sunday: By Appointment Only',
  facebook: '#saynessorianodentalclinic',
};

export default function AdminSettings() {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [pwLoading, setPwLoading] = useState(false);
  const [pwSuccess, setPwSuccess] = useState('');
  const [pwError, setPwError] = useState('');

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    if (newPassword.length < 6) { setPwError('Password must be at least 6 characters.'); return; }
    if (newPassword !== confirmPassword) { setPwError('Passwords do not match.'); return; }
    setPwLoading(true);
    setPwError('');
    setPwSuccess('');
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;
      setPwSuccess('Password updated successfully.');
      setNewPassword('');
      setConfirmPassword('');
    } catch (e) {
      setPwError(e.message ?? 'Failed to update password.');
    } finally {
      setPwLoading(false);
    }
  };

  return (
    <div style={{ padding: 'var(--space-8)', maxWidth: '720px' }}>
      <div style={{ marginBottom: 'var(--space-8)' }}>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-3xl)', fontWeight: 600, color: 'var(--charcoal-900)' }}>
          Settings
        </h1>
        <p style={{ color: 'var(--charcoal-400)', fontSize: 'var(--text-sm)' }}>
          Manage your admin account settings.
        </p>
      </div>

      <div
        style={{
          background: '#fff',
          border: '1px solid var(--ivory-200)',
          borderRadius: 'var(--radius-xl)',
          marginBottom: 'var(--space-6)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div style={{ padding: 'var(--space-5) var(--space-6)', borderBottom: '1px solid var(--ivory-200)', background: 'var(--ivory-50)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <Info size={16} style={{ color: 'var(--gold-500)' }} />
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-xl)', fontWeight: 600 }}>
            Clinic Information
          </h2>
        </div>
        <div style={{ padding: 'var(--space-6)', display: 'grid', gap: 'var(--space-4)' }}>
          <p style={{ fontSize: 'var(--text-xs)', color: 'var(--charcoal-400)', background: 'var(--info-50)', border: '1px solid #bfdbfe', borderRadius: 'var(--radius-md)', padding: 'var(--space-3) var(--space-4)' }}>
            These details are baked into the website content. Contact your developer to update clinic information.
          </p>
          {Object.entries(clinicInfo).map(([key, val]) => (
            <div key={key} style={{ display: 'grid', gridTemplateColumns: '160px 1fr', gap: 'var(--space-4)', alignItems: 'center', paddingBottom: 'var(--space-3)', borderBottom: '1px solid var(--ivory-200)' }}>
              <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--charcoal-400)' }}>
                {key.replace(/_/g, ' ')}
              </span>
              <span style={{ fontSize: 'var(--text-sm)', color: 'var(--charcoal-700)' }}>{val}</span>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          background: '#fff',
          border: '1px solid var(--ivory-200)',
          borderRadius: 'var(--radius-xl)',
          overflow: 'hidden',
          boxShadow: 'var(--shadow-sm)',
        }}
      >
        <div style={{ padding: 'var(--space-5) var(--space-6)', borderBottom: '1px solid var(--ivory-200)', background: 'var(--ivory-50)', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <Lock size={16} style={{ color: 'var(--gold-500)' }} />
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-xl)', fontWeight: 600 }}>
            Change Password
          </h2>
        </div>
        <div style={{ padding: 'var(--space-6)' }}>
          {pwSuccess && <div className="alert alert-success" style={{ marginBottom: 'var(--space-5)' }}>{pwSuccess}</div>}
          {pwError && <div className="alert alert-error" style={{ marginBottom: 'var(--space-5)' }}>{pwError}</div>}
          <form onSubmit={handlePasswordChange} style={{ display: 'grid', gap: 'var(--space-4)' }}>
            <div style={{ position: 'relative' }}>
              <label className="form-label">New Password</label>
              <input
                className="form-control"
                type={showPw ? 'text' : 'password'}
                placeholder="Minimum 6 characters"
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
                style={{ paddingRight: '44px' }}
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                style={{ position: 'absolute', right: '12px', bottom: '10px', background: 'none', border: 'none', color: 'var(--charcoal-400)', cursor: 'pointer' }}
              >
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <div>
              <label className="form-label">Confirm New Password</label>
              <input
                className="form-control"
                type={showPw ? 'text' : 'password'}
                placeholder="Repeat new password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
              />
            </div>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={pwLoading || !newPassword || !confirmPassword}
              style={{ width: 'fit-content' }}
            >
              {pwLoading ? 'Updating...' : <><Save size={14} /> Update Password</>}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
