
import React, { useState } from 'react';
import { Users, DollarSign, Ban, Edit, Trash2 } from 'lucide-react';

const AdminDashboard = () => {
    // Initial State loading from LocalStorage
    const [users, setUsers] = useState(() => {
        const savedUsers = localStorage.getItem('gym_members');
        return savedUsers ? JSON.parse(savedUsers) : [
            { id: 1, name: 'Emine Kullanıcı', status: 'Active', plan: 'Pro', validUntil: '2026-01-14' },
            { id: 2, name: 'Ahmet Yılmaz', status: 'Active', plan: 'Start', validUntil: '2025-12-30' },
            { id: 3, name: 'Mehmet Demir', status: 'Banned', plan: 'Elite', validUntil: '2026-06-01' },
            { id: 4, name: 'Ayşe Kaya', status: 'Active', plan: 'Pro', validUntil: '2026-02-15' },
        ];
    });

    const [newUser, setNewUser] = useState({ name: '', plan: 'Start', validUntil: '' });
    const [showAddForm, setShowAddForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    // Save to LocalStorage whenever users change
    React.useEffect(() => {
        localStorage.setItem('gym_members', JSON.stringify(users));
    }, [users]);

    const handleDelete = (id) => {
        if (window.confirm('Kullanıcıyı silmek istediğinize emin misiniz?')) {
            setUsers(users.filter(u => u.id !== id));
        }
    };

    const handleBan = (id) => {
        setUsers(users.map(user => {
            if (user.id === id) {
                const newStatus = user.status === 'Active' ? 'Banned' : 'Active';
                return { ...user, status: newStatus };
            }
            return user;
        }));
    };

    const handleEdit = (user) => {
        setEditingId(user.id);
        setNewUser({ name: user.name, plan: user.plan, validUntil: user.validUntil });
        setShowAddForm(true);
    };

    const handleSaveUser = (e) => {
        e.preventDefault();

        if (editingId) {
            // Update existing user
            setUsers(users.map(u => u.id === editingId ? { ...u, ...newUser } : u));
            setEditingId(null);
        } else {
            // Add new user
            const id = users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1;
            setUsers([...users, { id, ...newUser, status: 'Active' }]);
        }

        setNewUser({ name: '', plan: 'Start', validUntil: '' });
        setShowAddForm(false);
    };

    const calculateRevenue = () => {
        const prices = { 'Start': 750, 'Pro': 1250, 'Elite': 2000 };
        const total = users.reduce((acc, user) => {
            if (user.status === 'Active') {
                return acc + (prices[user.plan] || 0);
            }
            return acc;
        }, 0);
        return total.toLocaleString('tr-TR') + '₺';
    };

    return (
        <div className="container">
            <div style={{ marginBottom: '32px' }}>
                <div style={{ display: 'inline-block', padding: '4px 12px', borderRadius: '99px', backgroundColor: 'var(--color-danger)', fontSize: '0.75rem', fontWeight: 700, marginBottom: '8px' }}>YÖNETİCİ PANELİ</div>
                <h1 className="text-gradient">Salon Yönetimi</h1>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px', marginBottom: '40px' }}>
                <div className="card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                        <Users color="var(--color-accent)" size={24} />
                        <span style={{ color: 'var(--color-text-secondary)' }}>Toplam Üye</span>
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 700 }}>{users.length}</div>
                </div>
                <div className="card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
                        <DollarSign color="var(--color-success)" size={24} />
                        <span style={{ color: 'var(--color-text-secondary)' }}>Aylık Ciro</span>
                    </div>
                    <div style={{ fontSize: '2rem', fontWeight: 700 }}>{calculateRevenue()}</div>
                </div>
            </div>

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ padding: '24px', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3>Üye Listesi</h3>
                    <button
                        className="btn btn-primary"
                        onClick={() => {
                            if (showAddForm) {
                                setShowAddForm(false);
                                setEditingId(null);
                                setNewUser({ name: '', plan: 'Start', validUntil: '' });
                            } else {
                                setShowAddForm(true);
                            }
                        }}
                    >
                        {showAddForm ? 'Vazgeç' : '+ Yeni Üye Ekle'}
                    </button>
                </div>

                {showAddForm && (
                    <div style={{ padding: '24px', backgroundColor: 'rgba(59, 130, 246, 0.05)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                        <div style={{ marginBottom: '16px', fontWeight: 600, color: 'var(--color-accent)' }}>
                            {editingId ? 'Üye Bilgilerini Düzenle' : 'Yeni Üye Ekle'}
                        </div>
                        <form onSubmit={handleSaveUser} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', alignItems: 'end' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem' }}>Ad Soyad</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Örn: Ali Veli"
                                    style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #444', backgroundColor: '#222', color: 'white' }}
                                    value={newUser.name}
                                    onChange={e => setNewUser({ ...newUser, name: e.target.value })}
                                />
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem' }}>Paket</label>
                                <select
                                    style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #444', backgroundColor: '#222', color: 'white' }}
                                    value={newUser.plan}
                                    onChange={e => setNewUser({ ...newUser, plan: e.target.value })}
                                >
                                    <option value="Start">Start</option>
                                    <option value="Pro">Pro</option>
                                    <option value="Elite">Elite</option>
                                </select>
                            </div>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem' }}>Bitiş Tarihi</label>
                                <input
                                    type="date"
                                    required
                                    style={{ width: '100%', padding: '10px', borderRadius: '6px', border: '1px solid #444', backgroundColor: '#222', color: 'white' }}
                                    value={newUser.validUntil}
                                    onChange={e => setNewUser({ ...newUser, validUntil: e.target.value })}
                                />
                            </div>
                            <button type="submit" className="btn btn-success" style={{ backgroundColor: 'var(--color-success)', color: 'white' }}>
                                {editingId ? 'Güncelle' : 'Kaydet'}
                            </button>
                        </form>
                    </div>
                )}

                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}>
                                <th style={{ padding: '16px', color: 'var(--color-text-secondary)' }}>ID</th>
                                <th style={{ padding: '16px', color: 'var(--color-text-secondary)' }}>İsim</th>
                                <th style={{ padding: '16px', color: 'var(--color-text-secondary)' }}>Paket</th>
                                <th style={{ padding: '16px', color: 'var(--color-text-secondary)' }}>Bitiş Tarihi</th>
                                <th style={{ padding: '16px', color: 'var(--color-text-secondary)' }}>Durum</th>
                                <th style={{ padding: '16px', color: 'var(--color-text-secondary)' }}>İşlemler</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                    <td style={{ padding: '16px' }}>#{user.id}</td>
                                    <td style={{ padding: '16px', fontWeight: 600 }}>{user.name}</td>
                                    <td style={{ padding: '16px' }}>{user.plan}</td>
                                    <td style={{ padding: '16px' }}>{user.validUntil}</td>
                                    <td style={{ padding: '16px' }}>
                                        <span style={{
                                            padding: '4px 12px',
                                            borderRadius: '99px',
                                            fontSize: '0.75rem',
                                            backgroundColor: user.status === 'Active' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                            color: user.status === 'Active' ? 'var(--color-success)' : 'var(--color-danger)'
                                        }}>
                                            {user.status === 'Active' ? 'Aktif' : 'Yasaklı'}
                                        </span>
                                    </td>
                                    <td style={{ padding: '16px' }}>
                                        <div style={{ display: 'flex', gap: '8px' }}>
                                            <button style={{ padding: '8px', borderRadius: '4px', backgroundColor: '#333' }} onClick={() => handleEdit(user)}><Edit size={16} /></button>
                                            <button style={{ padding: '8px', borderRadius: '4px', backgroundColor: '#333', color: 'var(--color-warning)' }} onClick={() => handleBan(user.id)}><Ban size={16} /></button>
                                            <button style={{ padding: '8px', borderRadius: '4px', backgroundColor: '#333', color: 'var(--color-danger)' }} onClick={() => handleDelete(user.id)}><Trash2 size={16} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
