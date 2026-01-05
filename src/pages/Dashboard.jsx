import React, { useState } from 'react';

import { TrendingUp, Users, Clock, QrCode, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const StatCard = ({ title, value, subtext, icon, color }) => (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>{title}</span>
            <div style={{ padding: '8px', borderRadius: '8px', backgroundColor: `${color}20`, color: color }}>
                {icon}
            </div>
        </div>
        <div style={{ fontSize: '2rem', fontWeight: 700 }}>{value}</div>
        <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>{subtext}</div>
    </div >
);

const Dashboard = () => {
    const [showQR, setShowQR] = useState(false);
    const [qrCode, setQrCode] = useState(null);
    const [timer, setTimer] = useState(60);

    const handleOpenQR = () => {
        const randomCode = Math.random().toString(36).substring(7);
        setQrCode(`POWERGYM-${randomCode.toUpperCase()}`);
        setTimer(60);
        setShowQR(true);
    };

    React.useEffect(() => {
        let interval;
        if (showQR && timer > 0) {
            interval = setInterval(() => setTimer((t) => t - 1), 1000);
        } else if (timer === 0) {
            handleOpenQR(); // Refresh code
        }
        return () => clearInterval(interval);
    }, [showQR, timer]);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', position: 'relative' }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h1 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '8px' }}>Hoşgeldin, Emine 👋</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Bugün antrenman yapmak için harika bir gün!</p>
                </div>
                <button className="btn btn-primary" style={{ gap: '8px' }} onClick={handleOpenQR}>
                    <QrCode size={20} />
                    QR ile Giriş Yap
                </button>
            </div>

            {/* QR Modal */}
            {showQR && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    zIndex: 2000
                }} onClick={() => setShowQR(false)}>
                    <div className="card" style={{ textAlign: 'center', padding: '48px', maxWidth: '400px', width: '90%' }} onClick={e => e.stopPropagation()}>
                        <h2 style={{ marginBottom: '8px' }}>Turnikeye Okut</h2>
                        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '32px' }}>Salon girişindeki okuyucuya bu kodu gösterin.</p>

                        <div style={{ padding: '16px', backgroundColor: 'white', borderRadius: '16px', display: 'inline-block', marginBottom: '24px' }}>
                            <img
                                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${qrCode}`}
                                alt="QR Code"
                                style={{ width: '200px', height: '200px', display: 'block' }}
                            />
                        </div>

                        <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-accent)', marginBottom: '8px', fontFamily: 'monospace' }}>
                            {qrCode}
                        </div>

                        <div style={{ color: timer < 10 ? 'var(--color-danger)' : 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                            Kod yenileniyor: {timer}sn
                        </div>
                    </div>
                </div>
            )}

            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
                <StatCard
                    title="Kalan Giriş Hakkı"
                    value="12"
                    subtext="Paket bitişi: 14 Ocak 2026"
                    icon={<Clock size={24} />}
                    color="#3b82f6"
                />
                <StatCard
                    title="Salon Doluluk Oranı"
                    value="%42"
                    subtext="Şu an ideal yoğunlukta"
                    icon={<Users size={24} />}
                    color="#22c55e"
                />
                <StatCard
                    title="Tamamlanan Antrenman"
                    value="4"
                    subtext="Bu hafta hedefini %80 tamamladın"
                    icon={<TrendingUp size={24} />}
                    color="#eab308"
                />
            </div>

            {/* Main Content Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>

                {/* Weekly Plan Preview */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                        <h3>Bugünün Planı</h3>
                        <Link to="/training" style={{ color: 'var(--color-accent)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            Tümünü Gör <ArrowRight size={16} />
                        </Link>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {[
                            { name: 'Isınma (Koşu Bandı)', sets: '10 dk', completed: true },
                            { name: 'Bench Press', sets: '4 Set x 12 Tekrar', completed: false },
                            { name: 'Lat Pulldown', sets: '4 Set x 12 Tekrar', completed: false },
                            { name: 'Shoulder Press', sets: '3 Set x 15 Tekrar', completed: false },
                        ].map((exercise, i) => (
                            <div key={i} style={{
                                display: 'flex',
                                alignItems: 'center',
                                padding: '16px',
                                backgroundColor: 'rgba(255,255,255,0.03)',
                                borderRadius: '8px',
                                borderLeft: exercise.completed ? '4px solid var(--color-success)' : '4px solid var(--color-text-muted)'
                            }}>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: 600 }}>{exercise.name}</div>
                                    <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>{exercise.sets}</div>
                                </div>
                                <div style={{
                                    padding: '4px 12px',
                                    borderRadius: '999px',
                                    fontSize: '0.75rem',
                                    backgroundColor: exercise.completed ? 'rgba(34, 197, 94, 0.1)' : 'rgba(255,255,255,0.05)',
                                    color: exercise.completed ? 'var(--color-success)' : 'var(--color-text-secondary)'
                                }}>
                                    {exercise.completed ? 'Tamamlandı' : 'Bekliyor'}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Upsell / Info */}
                <div className="card" style={{ background: 'linear-gradient(145deg, #1a1a1a 0%, #0a0a0a 100%)', border: '1px solid var(--color-accent)' }}>
                    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', gap: '16px' }}>
                        <div style={{ width: '64px', height: '64px', backgroundColor: 'var(--color-accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(59, 130, 246, 0.4)' }}>
                            <TrendingUp color="white" size={32} />
                        </div>
                        <div>
                            <h3 style={{ marginBottom: '8px' }}>Yapay Zeka Koçun Hazır!</h3>
                            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem', marginBottom: '16px' }}>
                                Hedeflerine uygun, tamamen sana özel hazırlanmış antrenman programını hemen oluştur.
                            </p>
                            <Link to="/training" className="btn btn-primary" style={{ width: '100%' }}>
                                Plan Oluştur
                            </Link>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;
