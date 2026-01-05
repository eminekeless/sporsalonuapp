import React, { useState } from 'react';
import { Search, Info, X, Zap } from 'lucide-react';

const equipmentData = [
    { id: 1, name: 'Chest Press Makinesi', category: 'Göğüs', image: 'https://placehold.co/400x300/1a1a1a/FFF?text=Chest+Press' },
    { id: 2, name: 'Lat Pulldown', category: 'Sırt', image: 'https://placehold.co/400x300/1a1a1a/FFF?text=Lat+Pulldown' },
    { id: 3, name: 'Leg Extension', category: 'Bacak', image: 'https://placehold.co/400x300/1a1a1a/FFF?text=Leg+Extension' },
    { id: 4, name: 'Dumbbell Rack', category: 'Serbest Ağırlık', image: 'https://placehold.co/400x300/1a1a1a/FFF?text=Dumbbells' },
    { id: 5, name: 'Treadmill', category: 'Kardiyo', image: 'https://placehold.co/400x300/1a1a1a/FFF?text=Koşu+Bandı' },
    { id: 6, name: 'Cable Crossover', category: 'Genel', image: 'https://placehold.co/400x300/1a1a1a/FFF?text=Cable+Cross' },
];

const Equipment = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedItem, setSelectedItem] = useState(null);

    const filteredItems = equipmentData.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
                <div>
                    <h1 className="text-gradient">Ekipman Rehberi</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Salonumuzdaki aletleri nasıl kullanacağını öğren.</p>
                </div>
                <div style={{ position: 'relative', width: '300px' }}>
                    <input
                        type="text"
                        placeholder="Ekipman ara..."
                        style={{ width: '100%', padding: '12px 12px 12px 48px', borderRadius: '8px', backgroundColor: 'var(--color-bg-card)', border: '1px solid #333', color: 'white' }}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <Search size={20} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
                {filteredItems.map(item => (
                    <div key={item.id} className="card" style={{ padding: 0, overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.2s' }} onClick={() => setSelectedItem(item)}>
                        <div style={{ position: 'relative' }}>
                            <img src={item.image} alt={item.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
                            <div style={{ position: 'absolute', top: '12px', right: '12px', padding: '4px 12px', backgroundColor: 'rgba(0,0,0,0.7)', borderRadius: '99px', fontSize: '0.75rem' }}>
                                {item.category}
                            </div>
                        </div>
                        <div style={{ padding: '20px' }}>
                            <h3 style={{ fontSize: '1.25rem' }}>{item.name}</h3>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '12px', color: 'var(--color-accent)', fontSize: '0.875rem' }}>
                                <Info size={16} />
                                Nasıl kullanılır?
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
            {selectedItem && (
                <div style={{
                    position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                    backgroundColor: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(8px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '20px'
                }} onClick={() => setSelectedItem(null)}>
                    <div className="card" style={{ maxWidth: '700px', width: '100%', maxHeight: '90vh', overflowY: 'auto', position: 'relative', padding: 0 }} onClick={e => e.stopPropagation()}>
                        <button onClick={() => setSelectedItem(null)} style={{ position: 'absolute', top: '16px', right: '16px', zIndex: 10, padding: '8px', backgroundColor: 'rgba(0,0,0,0.5)', borderRadius: '50%' }}>
                            <X size={24} color="white" />
                        </button>

                        <img src={selectedItem.image} alt={selectedItem.name} style={{ width: '100%', height: '300px', objectFit: 'cover' }} />

                        <div style={{ padding: '32px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                                <h2 style={{ fontSize: '2rem' }}>{selectedItem.name}</h2>
                                <span style={{ padding: '4px 12px', backgroundColor: '#333', borderRadius: '4px', fontSize: '0.875rem' }}>{selectedItem.category}</span>
                            </div>

                            <div style={{ padding: '24px', backgroundColor: 'rgba(59, 130, 246, 0.1)', borderRadius: '12px', border: '1px solid var(--color-accent-glow)', marginBottom: '24px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', color: 'var(--color-accent)' }}>
                                    <Zap size={20} fill="var(--color-accent)" />
                                    <span style={{ fontWeight: 700 }}>Yapay Zeka Rehberi</span>
                                </div>
                                <p style={{ lineHeight: 1.6, color: 'var(--color-text-primary)' }}>
                                    Bu makine temel olarak <span style={{ color: 'var(--color-accent)' }}>{selectedItem.category}</span> kaslarını hedefler.
                                    Oturma pozisyonunu ayarlarken ayaklarının yere tam bastığından emin ol.
                                    Hareketi yaparken nefes ver, başlangıç pozisyonuna dönerken nefes al.
                                    Ani hareketlerden kaçın ve sırtını dayama pedinden ayırma.
                                </p>
                            </div>

                            <h3>Dikkat Edilmesi Gerekenler</h3>
                            <ul style={{ marginTop: '16px', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px', color: 'var(--color-text-secondary)' }}>
                                <li>Ağırlığı kontrollü indirip kaldırın.</li>
                                <li>Eklemlerinizi tamamen kilitlemekten kaçının.</li>
                                <li>Hareketi tam açıda uygulayın.</li>
                            </ul>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Equipment;
