import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, LogIn, UserPlus } from 'lucide-react';
import { supabase } from '../../lib/supabase.js';

export default function AdminLoginPage() {
  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate('/admin/dashboard');
    });
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) { setError('Email and password are required.'); return; }
    setLoading(true);
    setError('');
    try {
      let result;
      if (mode === 'login') {
        result = await supabase.auth.signInWithPassword({ email, password });
      } else {
        result = await supabase.auth.signUp({ email, password });
      }
      if (result.error) throw result.error;
      if (mode === 'register' && !result.data.session) {
        setError('Account created! You can now sign in.');
        setMode('login');
      } else {
        navigate('/admin/dashboard');
      }
    } catch (e) {
      setError(e.message ?? 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, var(--charcoal-900) 0%, #1a1408 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-8)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 60% 40%, rgba(201,160,48,0.1) 0%, transparent 60%)' }} />
      <div style={{ maxWidth: '420px', width: '100%', position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-8)' }}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-3xl)', fontWeight: 600, color: '#fff', lineHeight: 1.2 }}>Saynes-Soriano</div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold-400)' }}>Dental Clinic</div>
          </Link>
          <div style={{ marginTop: 'var(--space-6)', fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)' }}>Admin Portal</div>
        </div>
        <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 'var(--radius-2xl)', padding: 'var(--space-10)', backdropFilter: 'blur(12px)' }}>
          <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-2xl)', fontWeight: 600, color: '#fff', textAlign: 'center', marginBottom: 'var(--space-2)' }}>{mode === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
          <p style={{ textAlign: 'center', fontSize: 'var(--text-sm)', color: 'rgba(255,255,255,0.4)', marginBottom: 'var(--space-7)' }}>{mode === 'login' ? 'Sign in to your admin account' : 'Register a new admin account'}</p>
          {error && <div className={`alert ${error.includes('created') ? 'alert-success' : 'alert-error'}`} style={{ marginBottom: 'var(--space-5)' }}>{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" style={{ color: 'rgba(255,255,255,0.7)' }}>Email Address</label>
              <input className="form-control" type="email" placeholder="admin@clinic.com" value={email} onChange={e => setEmail(e.target.value)} style={{ background: 'rgba(255,255,255,0.06)', border: '1.5px solid rgba(255,255,255,0.12)', color: '#fff' }} autoComplete="email" />
            </div>
            <div className="form-group" style={{ position: 'relative' }}>
              <label className="form-label" style={{ color: 'rgba(255,255,255,0.7)' }}>Password</label>
              <input className="form-control" type={showPw ? 'text' : 'password'} placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} style={{ background: 'rgba(255,255,255,0.06)', border: '1.5px solid rgba(255,255,255,0.12)', color: '#fff', paddingRight: '48px' }} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} />
              <button type="button" onClick={() => setShowPw(!showPw)} style={{ position: 'absolute', right: '12px', bottom: '10px', background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', padding: '2px' }}>
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', marginTop: 'var(--space-4)', justifyContent: 'center' }}>
              {loading ? (mode === 'login' ? 'Signing in...' : 'Creating...') : <>{mode === 'login' ? <LogIn size={16} /> : <UserPlus size={16} />}{mode === 'login' ? ' Sign In' : ' Create Account'}</>}
            </button>
          </form>
          <div style={{ textAlign: 'center', marginTop: 'var(--space-6)' }}>
            <button onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }} style={{ background: 'none', border: 'none', color: 'var(--gold-400)', fontSize: 'var(--text-sm)', cursor: 'pointer' }}>
              {mode === 'login' ? "Don't have an account? Register" : 'Already have an account? Sign In'}
            </button>
          </div>
        </div>
        <div style={{ textAlign: 'center', marginTop: 'var(--space-5)' }}>
          <Link to="/" style={{ fontSize: 'var(--text-xs)', color: 'rgba(255,255,255,0.3)', transition: 'color var(--transition-fast)' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold-400)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.3)')}
          >← Back to Website</Link>
        </div>
      </div>
    </div>
  );
}
