import React, { useState } from 'react';
import { Sparkles, Play, Calendar } from 'lucide-react';

const Training = () => {
    const [isGenerating, setIsGenerating] = useState(false);
    const [plan, setPlan] = useState(null);
    const [formData, setFormData] = useState({
        goal: 'muscle',
        level: 'intermediate',
        days: '3',
        height: '',
        weight: '',
        fatRate: '',
        muscleRate: ''
    });

    const handleGenerate = (e) => {
        e.preventDefault();
        setIsGenerating(true);
        // Simulate AI delay
        setTimeout(() => {
            setIsGenerating(false);
            setPlan({
                title: 'Hipertrofi Odaklı Güç Programı',
                description: 'Senin için özel olarak hazırlanan bu program, kas kütlesini artırmaya ve temel güç kazanımına odaklanır.',
                schedule: [
                    { day: 'Pazartesi', focus: 'Göğüs & Triceps', exercises: ['Bench Press (4x10)', 'Incline Dumbbell Press (3x12)', 'Cable Pushdown (3x15)'] },
                    { day: 'Çarşamba', focus: 'Sırt & Biceps', exercises: ['Pull Up (3xMax)', 'Barbell Row (4x10)', 'Hammer Curl (3x12)'] },
                    { day: 'Cuma', focus: 'Bacak & Omuz', exercises: ['Squat (4x8)', 'Leg Press (3x12)', 'Overhead Press (4x10)'] }
                ]
            });
        }, 2000);
    };

    return (
        <div className="container">
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
                <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: 'var(--color-bg-card)', border: '1px solid var(--color-accent)' }}>
                    <Sparkles size={32} color="var(--color-accent)" />
                </div>
                <div>
                    <h1 style={{ marginBottom: '4px' }}>Yapay Zeka Antrenör</h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Hedeflerini gir, sana en uygun programı saniyeler içinde oluşturalım.</p>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '32px', alignItems: 'start' }}>

                {/* Form Card */}
                <div className="card">
                    <h3 style={{ marginBottom: '24px' }}>Profilini Oluştur</h3>
                    <form onSubmit={handleGenerate} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem' }}>Hedefin Nedir?</label>
                            <select
                                style={{ width: '100%', padding: '12px', borderRadius: '8px', backgroundColor: '#1a1a1a', border: '1px solid #333', color: 'white' }}
                                value={formData.goal}
                                onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                            >
                                <option value="muscle">Kas Kazanımı</option>
                                <option value="fatloss">Yağ Yakımı</option>
                                <option value="strength">Güç Artışı</option>
                                <option value="endurance">Kondisyon</option>
                            </select>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem' }}>Seviyen</label>
                            <select
                                style={{ width: '100%', padding: '12px', borderRadius: '8px', backgroundColor: '#1a1a1a', border: '1px solid #333', color: 'white' }}
                                value={formData.level}
                                onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                            >
                                <option value="beginner">Başlangıç (0-6 ay)</option>
                                <option value="intermediate">Orta Seviye (6-18 ay)</option>
                                <option value="advanced">İleri Seviye (18+ ay)</option>
                            </select>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem' }}>Haftalık Antrenman Sayısı</label>
                            <select
                                style={{ width: '100%', padding: '12px', borderRadius: '8px', backgroundColor: '#1a1a1a', border: '1px solid #333', color: 'white' }}
                                value={formData.days}
                                onChange={(e) => setFormData({ ...formData, days: e.target.value })}
                            >
                                <option value="2">2 Gün</option>
                                <option value="3">3 Gün</option>
                                <option value="4">4 Gün</option>
                                <option value="5">5 Gün</option>
                            </select>
                        </div>

                        <div>
                            <label style={{ display: 'block', marginBottom: '12px', fontSize: '0.875rem' }}>Vücut Ölçüleri</label>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                <input
                                    type="number"
                                    placeholder="Boy (cm)"
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', backgroundColor: '#1a1a1a', border: '1px solid #333', color: 'white' }}
                                    value={formData.height}
                                    onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                                />
                                <input
                                    type="number"
                                    placeholder="Kilo (kg)"
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', backgroundColor: '#1a1a1a', border: '1px solid #333', color: 'white' }}
                                    value={formData.weight}
                                    onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                                />
                                <input
                                    type="number"
                                    placeholder="Yağ Oranı (%)"
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', backgroundColor: '#1a1a1a', border: '1px solid #333', color: 'white' }}
                                    value={formData.fatRate}
                                    onChange={(e) => setFormData({ ...formData, fatRate: e.target.value })}
                                />
                                <input
                                    type="number"
                                    placeholder="Kas Oranı (%)"
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', backgroundColor: '#1a1a1a', border: '1px solid #333', color: 'white' }}
                                    value={formData.muscleRate}
                                    onChange={(e) => setFormData({ ...formData, muscleRate: e.target.value })}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={isGenerating}
                            style={{ opacity: isGenerating ? 0.7 : 1 }}
                        >
                            {isGenerating ? (
                                <>
                                    <Sparkles size={20} className="spin" style={{ marginRight: '8px' }} />
                                    Analiz Ediliyor...
                                </>
                            ) : (
                                'Program Oluştur'
                            )}
                        </button>
                    </form>
                </div>

                {/* Results Area */}
                <div>
                    {!plan && !isGenerating && (
                        <div style={{
                            height: '400px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: '2px dashed #333',
                            borderRadius: '16px',
                            color: 'var(--color-text-muted)'
                        }}>
                            <Calendar size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
                            <p>Henüz bir program oluşturulmadı.</p>
                        </div>
                    )}

                    {isGenerating && (
                        <div style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <div className="card" style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: '2rem', marginBottom: '16px' }}>🤖</div>
                                <h3>Yapay Zeka Düşünüyor...</h3>
                                <p style={{ color: 'var(--color-text-secondary)' }}>Vücut tipine ve hedeflerine en uygun egzersizler seçiliyor.</p>
                            </div>
                        </div>
                    )}

                    {plan && (
                        <div className="card" style={{ animation: 'fadeIn 0.5s ease-out' }}>
                            <div style={{ marginBottom: '24px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '16px' }}>
                                <div style={{ fontSize: '0.75rem', color: 'var(--color-accent)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px' }}>Senin İçin Hazırlandı</div>
                                <h2 style={{ fontSize: '1.75rem', margin: '4px 0 8px 0' }}>{plan.title}</h2>
                                <p style={{ color: 'var(--color-text-secondary)' }}>{plan.description}</p>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                                {plan.schedule.map((day, i) => (
                                    <div key={i} style={{ backgroundColor: 'rgba(255,255,255,0.03)', borderRadius: '8px', overflow: 'hidden' }}>
                                        <div style={{ padding: '12px 16px', backgroundColor: 'rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                            <span style={{ fontWeight: 600 }}>{day.day}</span>
                                            <span style={{ fontSize: '0.875rem', color: 'var(--color-accent)' }}>{day.focus}</span>
                                        </div>
                                        <div style={{ padding: '16px' }}>
                                            {day.exercises.map((ex, j) => (
                                                <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '0.9rem' }}>
                                                    <Play size={14} color="var(--color-text-muted)" fill="var(--color-text-muted)" />
                                                    {ex}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
};

export default Training;
