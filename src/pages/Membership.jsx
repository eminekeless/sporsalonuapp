import React, { useState } from 'react';
import { Check, X, CreditCard, Lock, Pencil, Save, RotateCcw } from 'lucide-react';

const PlanCard = ({ id, title, price, features, isPopular, onSelect, onEdit, onSave, isEditing, onCancel }) => {
    const [editPrice, setEditPrice] = useState(price);

    return (
        <div className="card" style={{
            position: 'relative',
            border: isPopular ? '2px solid var(--color-accent)' : '1px solid rgba(255,255,255,0.1)',
            transform: isPopular ? 'scale(1.05)' : 'scale(1)',
            zIndex: isPopular ? 1 : 0
        }}>
            {isPopular && (
                <div style={{
                    position: 'absolute',
                    top: '-12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    backgroundColor: 'var(--color-accent)',
                    padding: '4px 12px',
                    borderRadius: '999px',
                    fontSize: '0.75rem',
                    fontWeight: 700
                }}>
                    EN POPÜLER
                </div>
            )}
            <h3 style={{ fontSize: '1.5rem', marginBottom: '8px' }}>{title}</h3>

            <div style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                {isEditing ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <input
                            type="text"
                            value={editPrice}
                            onChange={(e) => setEditPrice(e.target.value)}
                            style={{
                                width: '100px', padding: '4px', borderRadius: '4px',
                                border: '1px solid var(--color-accent)', background: '#222',
                                color: 'white', fontSize: '1.5rem', fontWeight: 700
                            }}
                        />
                        <button onClick={() => onSave(id, editPrice)} style={{ color: 'var(--color-success)', background: 'none', border: 'none', cursor: 'pointer' }} title="Kaydet">
                            <Save size={20} />
                        </button>
                        <button onClick={onCancel} style={{ color: 'var(--color-text-muted)', background: 'none', border: 'none', cursor: 'pointer' }} title="İptal">
                            <RotateCcw size={20} />
                        </button>
                    </div>
                ) : (
                    <div style={{ fontSize: '2.5rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {price}
                        <span style={{ fontSize: '1rem', color: 'var(--color-text-muted)', fontWeight: 400 }}>/ay</span>
                        <button onClick={() => onEdit(id, price)} style={{ color: 'var(--color-text-muted)', background: 'none', border: 'none', cursor: 'pointer', opacity: 0.5 }} title="Fiyatı Düzenle">
                            <Pencil size={16} />
                        </button>
                    </div>
                )}
            </div>

            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '32px' }}>
                {features.map((feature, i) => (
                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        {feature.included ? (
                            <Check size={20} color="var(--color-success)" />
                        ) : (
                            <X size={20} color="var(--color-text-muted)" />
                        )}
                        <span style={{ color: feature.included ? 'var(--color-text-primary)' : 'var(--color-text-muted)' }}>
                            {feature.text}
                        </span>
                    </li>
                ))}
            </ul>
            <button
                className={isPopular ? 'btn btn-primary' : 'btn btn-outline'}
                style={{ width: '100%' }}
                onClick={onSelect}
            >
                Satın Al
            </button>
        </div>
    );
};

const Membership = () => {
    const [showModal, setShowModal] = useState(false);
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [editingId, setEditingId] = useState(null);

    const [plans, setPlans] = useState(() => {
        const savedPlans = localStorage.getItem('membershipPlans');
        return savedPlans ? JSON.parse(savedPlans) : [
            {
                id: 1,
                title: 'Başlangıç',
                price: '750₺',
                features: [
                    { text: 'Sınırsız Giriş', included: true },
                    { text: 'Duş & Soyunma Odası', included: true },
                    { text: 'Yapay Zeka Koç', included: false },
                    { text: 'Grup Dersleri', included: false },
                ]
            },
            {
                id: 2,
                title: 'Pro',
                price: '1250₺',
                isPopular: true,
                features: [
                    { text: 'Sınırsız Giriş', included: true },
                    { text: 'Duş & Soyunma Odası', included: true },
                    { text: 'Yapay Zeka Koç', included: true },
                    { text: 'Grup Dersleri (Haftada 2)', included: true },
                ]
            },
            {
                id: 3,
                title: 'Elite',
                price: '2000₺',
                features: [
                    { text: 'Sınırsız Giriş', included: true },
                    { text: 'Özel Havlu & Dolap', included: true },
                    { text: 'Yapay Zeka Koç (Premium)', included: true },
                    { text: 'Sınırsız Grup Dersi', included: true },
                ]
            }
        ];
    });

    const handleEditStart = (id) => {
        setEditingId(id);
    };

    const handleEditSave = (id, newPrice) => {
        const updatedPlans = plans.map(plan =>
            plan.id === id ? { ...plan, price: newPrice } : plan
        );
        setPlans(updatedPlans);
        localStorage.setItem('membershipPlans', JSON.stringify(updatedPlans));
        setEditingId(null);
    };

    const handleSelect = (plan) => {
        setSelectedPlan(plan);
        setShowModal(true);
    };

    const handleClose = () => {
        setShowModal(false);
        setSelectedPlan(null);
    };

    const handlePayment = (e) => {
        e.preventDefault();
        alert('Ödeme başarıyla alındı! (Simülasyon)');
        handleClose();
    };

    return (
        <div className="container">
            <div style={{ textAlign: 'center', marginBottom: '48px' }}>
                <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '16px' }}>Üyeliğini Seç</h1>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.25rem' }}>
                    Senin hedeflerin, senin planın. İhtiyacına en uygun paketi seç.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', marginBottom: '64px' }}>
                {plans.map((plan) => (
                    <PlanCard
                        key={plan.id}
                        {...plan}
                        onSelect={() => handleSelect(plan)}
                        onEdit={handleEditStart}
                        onSave={handleEditSave}
                        onCancel={() => setEditingId(null)}
                        isEditing={editingId === plan.id}
                    />
                ))}
            </div>

            {/* Payment Modal */}
            {showModal && (
                <div style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.8)',
                    backdropFilter: 'blur(4px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    zIndex: 1000,
                    padding: '16px'
                }}>
                    <div className="card" style={{ maxWidth: '500px', width: '100%', position: 'relative' }}>
                        <button
                            onClick={handleClose}
                            style={{ position: 'absolute', top: '16px', right: '16px', color: 'var(--color-text-muted)' }}
                        >
                            <X size={24} />
                        </button>

                        <h2 style={{ marginBottom: '24px' }}>Ödeme Yap</h2>

                        <div style={{ padding: '16px', backgroundColor: 'rgba(59, 130, 246, 0.1)', borderRadius: '8px', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)' }}>Seçilen Paket</div>
                                <div style={{ fontWeight: 700, fontSize: '1.125rem' }}>{selectedPlan?.title}</div>
                            </div>
                            <div style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-accent)' }}>{selectedPlan?.price}</div>
                        </div>

                        <form onSubmit={handlePayment} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem' }}>Kart Üzerindeki İsim</label>
                                <input type="text" placeholder="Ad Soyad" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #333', backgroundColor: '#1a1a1a', color: 'white' }} required />
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem' }}>Kart Numarası</label>
                                <div style={{ position: 'relative' }}>
                                    <input type="text" placeholder="0000 0000 0000 0000" style={{ width: '100%', padding: '12px', paddingLeft: '48px', borderRadius: '8px', border: '1px solid #333', backgroundColor: '#1a1a1a', color: 'white' }} required />
                                    <CreditCard size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem' }}>Son Kullanma Tarihi</label>
                                    <input type="text" placeholder="AA/YY" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #333', backgroundColor: '#1a1a1a', color: 'white' }} required />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem' }}>CVV</label>
                                    <input type="text" placeholder="123" style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #333', backgroundColor: '#1a1a1a', color: 'white' }} required />
                                </div>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px', color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
                                <Lock size={16} /> Güvenli Ödeme (256-bit SSL)
                            </div>

                            <button type="submit" className="btn btn-primary" style={{ marginTop: '16px' }}>
                                Ödemeyi Tamamla
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Membership;
