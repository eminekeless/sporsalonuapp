import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Home, CreditCard, Dumbbell, Info, History, User, LockKeyhole, ShoppingBag } from 'lucide-react';
import '../index.css';

const Layout = () => {
  const { user, logout } = useAuth();

  const navItems = [
    { path: '/', icon: <Home size={24} />, label: 'Panel' },
    { path: '/membership', icon: <CreditCard size={24} />, label: 'Üyelik' },
    { path: '/training', icon: <Dumbbell size={24} />, label: 'Antrenman' },
    { path: '/shop', icon: <ShoppingBag size={24} />, label: 'Mağaza' },
    { path: '/equipment', icon: <Info size={24} />, label: 'Ekipmanlar' },
    { path: '/history', icon: <History size={24} />, label: 'Geçmiş' },
  ];

  if (user?.role === 'admin') {
    navItems.push({ path: '/admin', icon: <LockKeyhole size={24} />, label: 'Yönetici Paneli' });
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      {/* Sidebar - Hidden on mobile, handled differently normally but keeping simple */}
      <aside style={{
        width: '250px',
        backgroundColor: 'var(--color-bg-secondary)',
        borderRight: '1px solid rgba(255,255,255,0.05)',
        padding: '24px',
        display: 'flex',
        flexDirection: 'column'
      }}>
        <div style={{ marginBottom: '40px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '40px', height: '40px', backgroundColor: 'var(--color-accent)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Dumbbell color="white" size={24} />
          </div>
          <h2 style={{ fontSize: '1.25rem' }}>PowerGym<span style={{ color: 'var(--color-accent)' }}>.AI</span></h2>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderRadius: 'var(--radius-md)',
                color: isActive ? 'white' : 'var(--color-text-secondary)',
                backgroundColor: isActive ? 'var(--color-accent)' : 'transparent',
                transition: 'all 0.2s'
              })}
            >
              {item.icon}
              <span style={{ fontWeight: 500 }}>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div style={{ paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '32px', height: '32px', backgroundColor: '#333', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User size={16} />
            </div>
            <div style={{ flex: 1 }}>
              <p style={{ fontSize: '0.875rem', fontWeight: 600 }}>{user?.name || 'Kullanıcı'}</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
                {user?.role === 'admin' ? 'Yönetici' : 'Standart Üye'}
              </p>
            </div>
          </div>
          <button
            onClick={logout}
            className="btn"
            style={{ width: '100%', marginTop: '16px', border: '1px solid rgba(255,255,255,0.1)', fontSize: '0.875rem' }}
          >
            Çıkış Yap
          </button>
        </div>
      </aside>

      <main style={{ flex: 1, padding: '32px', overflowY: 'auto' }}>
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
