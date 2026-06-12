import { useState, useEffect } from 'react';
import { Outlet, NavLink, useNavigate, Link } from 'react-router-dom';
import { LayoutDashboard, Users, Calendar, Scissors, Settings, LogOut, Menu, X, ChevronRight } from 'lucide-react';
import { supabase } from '../lib/supabase.js';

const navItems = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/patients', label: 'Patients', icon: Users },
  { to: '/admin/appointments', label: 'Appointments', icon: Calendar },
  { to: '/admin/services', label: 'Services', icon: Scissors },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) setUserEmail(data.user.email ?? '');
    });
  }, []);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login');
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--ivory-50)' }}>
      {/* Sidebar */}
      <aside
        className="admin-sidebar"
        style={{
          width: '260px',
          background: 'var(--charcoal-900)',
          display: 'flex',
          flexDirection: 'column',
          position: 'fixed',
          top: 0,
          left: 0,
          bottom: 0,
          zIndex: 100,
          transform: sidebarOpen ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.3s ease',
        }}
      >
        <div style={{ padding: 'var(--space-6)', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 'var(--text-xl)', fontWeight: 600, color: '#fff', lineHeight: 1.2 }}>
              Saynes-Soriano
            </div>
            <div style={{ fontFamily: 'var(--font-sans)', fontSize: 'var(--text-xs)', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--gold-400)' }}>
              Admin Portal
            </div>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="sidebar-close-btn"
            style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.5)', padding: 'var(--space-1)', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>

        <nav style={{ flex: 1, padding: 'var(--space-4) 0', overflowY: 'auto' }}>
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: 'var(--space-3)',
                padding: 'var(--space-3) var(--space-6)',
                fontSize: 'var(--text-sm)',
                fontWeight: 500,
                color: isActive ? 'var(--gold-400)' : 'rgba(255,255,255,0.65)',
                background: isActive ? 'rgba(201,160,48,0.1)' : 'transparent',
                borderRight: isActive ? '3px solid var(--gold-500)' : '3px solid transparent',
                transition: 'all var(--transition-fast)',
                textDecoration: 'none',
              })}
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div style={{ padding: 'var(--space-4) var(--space-6)', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          {userEmail && (
            <div style={{ fontSize: 'var(--text-xs)', color: 'rgba(255,255,255,0.4)', marginBottom: 'var(--space-3)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {userEmail}
            </div>
          )}
          <button
            onClick={handleSignOut}
            style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', background: 'none', border: 'none', color: 'rgba(255,255,255,0.55)', fontSize: 'var(--text-sm)', cursor: 'pointer', padding: 0, width: '100%' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--error-500)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.55)')}
          >
            <LogOut size={16} /> Sign Out
          </button>
        </div>
      </aside>

      {sidebarOpen && (
        <div onClick={() => setSidebarOpen(false)} className="sidebar-overlay" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 99 }} />
      )}

      {/* Main */}
      <div className="admin-main" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <header style={{ height: '64px', background: '#fff', borderBottom: '1px solid var(--ivory-200)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 var(--space-6)', position: 'sticky', top: 0, zIndex: 50, boxShadow: 'var(--shadow-xs)' }}>
          <button
            onClick={() => setSidebarOpen(true)}
            className="sidebar-toggle"
            style={{ background: 'none', border: 'none', color: 'var(--charcoal-700)', padding: 'var(--space-2)', display: 'none', cursor: 'pointer' }}
          >
            <Menu size={22} />
          </button>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--text-sm)', color: 'var(--charcoal-400)' }}>
            <Link to="/" style={{ color: 'var(--gold-600)', fontSize: 'var(--text-xs)', fontWeight: 500 }}>View Site</Link>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--charcoal-600)', fontSize: 'var(--text-xs)' }}>Admin</span>
          </div>
        </header>
        <main style={{ flex: 1, overflow: 'auto' }}>
          <Outlet />
        </main>
      </div>

      <style>{`
        @media (min-width: 901px) {
          .admin-sidebar { transform: translateX(0) !important; position: sticky !important; top: 0 !important; height: 100vh !important; flex-shrink: 0; }
          .sidebar-close-btn { display: none !important; }
          .sidebar-overlay { display: none !important; }
          .sidebar-toggle { display: none !important; }
        }
        @media (max-width: 900px) {
          .sidebar-toggle { display: flex !important; }
        }
      `}</style>
    </div>
  );
}
