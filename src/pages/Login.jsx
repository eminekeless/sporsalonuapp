import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Lock, User } from 'lucide-react';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const result = login(username, password);
        if (result.success) {
            navigate('/');
        } else {
            setError(result.message);
        }
    };

    return (
        <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'radial-gradient(circle at center, #1a1a1a 0%, #000 100%)' }}>
            <div className="card" style={{ maxWidth: '400px', width: '90%', padding: '40px' }}>
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                    <h1 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '8px' }}>PowerGym.AI</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Hesabınıza giriş yapın</p>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {error && (
                        <div style={{ padding: '12px', backgroundColor: 'rgba(239, 68, 68, 0.1)', border: '1px solid var(--color-danger)', borderRadius: '8px', color: 'var(--color-danger)', fontSize: '0.875rem', textAlign: 'center' }}>
                            {error}
                        </div>
                    )}

                    <div style={{ position: 'relative' }}>
                        <input
                            type="text"
                            placeholder="Kullanıcı Adı"
                            style={{ width: '100%', padding: '12px 12px 12px 48px', borderRadius: '8px', backgroundColor: 'var(--color-bg-primary)', border: '1px solid #333', color: 'white' }}
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                        <User size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                    </div>

                    <div style={{ position: 'relative' }}>
                        <input
                            type="password"
                            placeholder="Şifre"
                            style={{ width: '100%', padding: '12px 12px 12px 48px', borderRadius: '8px', backgroundColor: 'var(--color-bg-primary)', border: '1px solid #333', color: 'white' }}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <Lock size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                    </div>

                    <button type="submit" className="btn btn-primary" style={{ marginTop: '8px' }}>
                        Giriş Yap
                    </button>
                </form>

                <div style={{ marginTop: '24px', textAlign: 'center', fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>
                    <p>Demo Hesaplar:</p>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '4px' }}>
                        <span>user / user123</span>
                        <span>admin / admin123</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
