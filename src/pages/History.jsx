import React from 'react';
import { Clock, Calendar } from 'lucide-react';

const historyData = [
    { id: 1, date: '22 Aralık 2025', enter: '18:30', exit: '20:15', duration: '1 sa 45 dk', status: 'Completed' },
    { id: 2, date: '20 Aralık 2025', enter: '19:00', exit: '20:30', duration: '1 sa 30 dk', status: 'Completed' },
    { id: 3, date: '18 Aralık 2025', enter: '07:30', exit: '08:45', duration: '1 sa 15 dk', status: 'Completed' },
    { id: 4, date: '15 Aralık 2025', enter: '18:45', exit: '20:00', duration: '1 sa 15 dk', status: 'Completed' },
    { id: 5, date: '12 Aralık 2025', enter: '19:00', exit: '20:45', duration: '1 sa 45 dk', status: 'Completed' },
];

const History = () => {
    return (
        <div className="container">
            <div style={{ marginBottom: '32px' }}>
                <h1 className="text-gradient">Giriş / Çıkış Geçmişi</h1>
                <p style={{ color: 'var(--color-text-secondary)' }}>Spor salonundaki tüm aktivitelerin kayıt altında.</p>
            </div>

            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                        <thead>
                            <tr style={{ backgroundColor: 'rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                                <th style={{ padding: '16px', fontWeight: 600, color: 'var(--color-text-secondary)' }}>Tarih</th>
                                <th style={{ padding: '16px', fontWeight: 600, color: 'var(--color-text-secondary)' }}>Giriş Saati</th>
                                <th style={{ padding: '16px', fontWeight: 600, color: 'var(--color-text-secondary)' }}>Çıkış Saati</th>
                                <th style={{ padding: '16px', fontWeight: 600, color: 'var(--color-text-secondary)' }}>Süre</th>
                                <th style={{ padding: '16px', fontWeight: 600, color: 'var(--color-text-secondary)' }}>Durum</th>
                            </tr>
                        </thead>
                        <tbody>
                            {historyData.map((item, index) => (
                                <tr key={item.id} style={{ borderBottom: index !== historyData.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                                    <td style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        <Calendar size={16} color="var(--color-text-muted)" />
                                        {item.date}
                                    </td>
                                    <td style={{ padding: '16px' }}>{item.enter}</td>
                                    <td style={{ padding: '16px' }}>{item.exit}</td>
                                    <td style={{ padding: '16px', color: 'var(--color-text-secondary)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            <Clock size={16} />
                                            {item.duration}
                                        </div>
                                    </td>
                                    <td style={{ padding: '16px' }}>
                                        <span style={{
                                            padding: '4px 12px',
                                            borderRadius: '99px',
                                            backgroundColor: 'rgba(34, 197, 94, 0.1)',
                                            color: 'var(--color-success)',
                                            fontSize: '0.875rem'
                                        }}>
                                            Tamamlandı
                                        </span>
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

export default History;
