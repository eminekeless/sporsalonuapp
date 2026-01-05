import React, { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CreditCard, Lock, ArrowLeft, ShieldCheck } from 'lucide-react';

const Payment = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { totalAmount, cartItems } = location.state || { totalAmount: 0, cartItems: [] };

    useEffect(() => {
        if (!location.state) {
            navigate('/shop');
        }
    }, [location, navigate]);

    const handlePayment = (e) => {
        e.preventDefault();
        // Simulation of payment processing
        setTimeout(() => {
            alert('Ödemeniz başarıyla alındı! Teşekkür ederiz.');
            navigate('/shop');
        }, 1500);
    };

    if (!location.state) return null;

    return (
        <div className="container" style={{ padding: '40px 20px', maxWidth: '1000px' }}>
            <button
                onClick={() => navigate(-1)}
                style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    background: 'none', border: 'none', color: 'var(--color-text-secondary)',
                    cursor: 'pointer', marginBottom: '32px'
                }}
            >
                <ArrowLeft size={20} /> Mağazaya Dön
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
                {/* Left Column: Payment Form */}
                <div>
                    <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>Ödeme Bilgileri</h2>
                    <p style={{ color: 'var(--color-text-secondary)', marginBottom: '32px' }}>
                        Lütfen kart bilgilerinizi giriniz.
                    </p>

                    <form onSubmit={handlePayment} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Kart Üzerindeki İsim</label>
                            <input type="text" placeholder="Ad Soyad" style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', color: 'white', fontSize: '1rem' }} required />
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Kart Numarası</label>
                            <div style={{ position: 'relative' }}>
                                <input type="text" placeholder="0000 0000 0000 0000" style={{ width: '100%', padding: '16px', paddingLeft: '56px', borderRadius: '12px', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', color: 'white', fontSize: '1rem' }} required maxLength={19} />
                                <CreditCard size={24} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                            </div>
                        </div>

                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Son Kullanma</label>
                                <input type="text" placeholder="AA/YY" style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', color: 'white', fontSize: '1rem' }} required maxLength={5} />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>CVV</label>
                                <input type="text" placeholder="123" style={{ width: '100%', padding: '16px', borderRadius: '12px', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)', color: 'white', fontSize: '1rem' }} required maxLength={3} />
                            </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', backgroundColor: 'rgba(16, 185, 129, 0.1)', borderRadius: '12px', color: 'var(--color-success)' }}>
                            <ShieldCheck size={24} />
                            <span style={{ fontSize: '0.9rem' }}>Ödemeniz 256-bit SSL şifreleme ile güvendedir.</span>
                        </div>

                        <button type="submit" className="btn btn-primary" style={{ marginTop: '16px', height: '56px', fontSize: '1.1rem' }}>
                            {totalAmount}₺ Öde
                        </button>
                    </form>
                </div>

                {/* Right Column: Order Summary */}
                <div style={{ backgroundColor: 'var(--color-surface)', borderRadius: '24px', padding: '32px', height: 'fit-content' }}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: '24px' }}>Sipariş Özeti</h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '24px', maxHeight: '400px', overflowY: 'auto' }}>
                        {cartItems.map((item, index) => (
                            <div key={index} style={{ display: 'flex', gap: '16px' }}>
                                <div style={{ width: '64px', height: '64px', borderRadius: '8px', overflow: 'hidden', flexShrink: 0 }}>
                                    <img src={item.image} alt={item.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontSize: '0.95rem', fontWeight: 600, marginBottom: '4px' }}>{item.name}</div>
                                    <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{item.quantity} adet x {item.price}₺</div>
                                </div>
                                <div style={{ fontWeight: 600 }}>{item.price * item.quantity}₺</div>
                            </div>
                        ))}
                    </div>

                    <div style={{ borderTop: '1px solid var(--color-border)', paddingTop: '24px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                            <span style={{ color: 'var(--color-text-secondary)' }}>Ara Toplam</span>
                            <span>{totalAmount}₺</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                            <span style={{ color: 'var(--color-text-secondary)' }}>Kargo</span>
                            <span style={{ color: 'var(--color-success)' }}>Ücretsiz</span>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '1.5rem', fontWeight: 700 }}>
                            <span>Toplam</span>
                            <span style={{ color: 'var(--color-accent)' }}>{totalAmount}₺</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Payment;
