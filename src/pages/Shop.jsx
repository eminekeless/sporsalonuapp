import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, ChevronRight, Tag, X, Trash2, Plus, Minus, ShoppingCart, Pencil } from 'lucide-react';

const Shop = () => {
    // Initial data with more items to demonstrate "See All"
    const [products, setProducts] = useState(() => {
        const savedProducts = localStorage.getItem('shopProducts');
        let initialProducts;

        if (savedProducts) {
            initialProducts = JSON.parse(savedProducts);
            // Migration: Update hoodie image even if loaded from storage
            if (initialProducts.clothing) {
                initialProducts.clothing = initialProducts.clothing.map(item =>
                    item.id === 10 ? { ...item, image: '/training_hoodie.png' } : item
                );
            }
        } else {
            initialProducts = {
                supplements: [
                    { id: 1, name: 'Whey Protein Isolate', price: 1299, image: 'https://images.unsplash.com/photo-1579722821273-0f6c7d44362f?auto=format&fit=crop&q=80&w=400', category: 'Protein' },
                    { id: 2, name: 'BCAA Energy', price: 499, image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&q=80&w=400', category: 'Energy' },
                    { id: 3, name: 'Creatine Monohydrate', price: 399, image: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?auto=format&fit=crop&q=80&w=400', category: 'Performance' },
                    { id: 4, name: 'Pre-Workout Storm', price: 699, image: 'https://images.unsplash.com/photo-1605296867304-6f2b4e673063?auto=format&fit=crop&q=80&w=400', category: 'Energy' },
                    { id: 11, name: 'Casein Protein', price: 1100, image: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&q=80&w=400', category: 'Protein' },
                    { id: 12, name: 'Mass Gainer', price: 899, image: 'https://images.unsplash.com/photo-1583454110551-21f2fa928d33?auto=format&fit=crop&q=80&w=400', category: 'Mass' },
                ],
                snacks: [
                    { id: 5, name: 'High Protein Bar', price: 45, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&q=80&w=400', category: 'Snack' },
                    { id: 6, name: 'Oat Energy Ball', price: 35, image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&q=80&w=400', category: 'Snack' },
                    { id: 7, name: 'Peanut Butter Fit', price: 120, image: 'https://images.unsplash.com/photo-1620917670397-a02b11545121?auto=format&fit=crop&q=80&w=400', category: 'Spread' },
                    { id: 13, name: 'Protein Cookie', price: 55, image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=400', category: 'Snack' },
                    { id: 14, name: 'Keto Bar', price: 60, image: 'https://images.unsplash.com/photo-1571506165871-ee72a35bc9d4?auto=format&fit=crop&q=80&w=400', category: 'Diet' },
                ],
                clothing: [
                    { id: 8, name: 'Pro Performance Tee', price: 450, image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?auto=format&fit=crop&q=80&w=400', category: 'Apparel' },
                    { id: 9, name: 'Compression Shorts', price: 380, image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=400', category: 'Apparel' },
                    { id: 10, name: 'Training Hoodie', price: 850, image: '/training_hoodie.png', category: 'Apparel' },
                    { id: 15, name: 'Gym Bag', price: 1200, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=400', category: 'Accessory' },
                ]
            };
        }
        return initialProducts;
    });

    const [expandedSections, setExpandedSections] = useState({
        supplements: false,
        snacks: false,
        clothing: false
    });

    const [editingProduct, setEditingProduct] = useState({ id: null, price: '' });

    const [showAddModal, setShowAddModal] = useState(false);
    const [newProduct, setNewProduct] = useState({
        name: '',
        price: '',
        image: '',
        category: 'Protein', // default sub-category tag
        section: 'supplements' // default section
    });

    const toggleSection = (section) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    const startEditing = (product) => {
        setEditingProduct({ id: product.id, price: product.price });
    };

    const cancelEditing = () => {
        setEditingProduct({ id: null, price: '' });
    };

    const savePrice = (category, productId) => {
        setProducts(prev => {
            const updated = {
                ...prev,
                [category]: prev[category].map(p =>
                    p.id === productId ? { ...p, price: Number(editingProduct.price) } : p
                )
            };
            localStorage.setItem('shopProducts', JSON.stringify(updated));
            return updated;
        });
        setEditingProduct({ id: null, price: '' });
    };

    const handleAddProduct = (e) => {
        e.preventDefault();
        const product = {
            id: Date.now(),
            name: newProduct.name,
            price: Number(newProduct.price),
            image: newProduct.image || 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=400', // fallback
            category: newProduct.category
        };

        setProducts(prev => {
            const updated = {
                ...prev,
                [newProduct.section]: [...prev[newProduct.section], product]
            };
            localStorage.setItem('shopProducts', JSON.stringify(updated));
            return updated;
        });

        setShowAddModal(false);
        setNewProduct({ name: '', price: '', image: '', category: 'Protein', section: 'supplements' });
    };

    const handleDeleteProduct = (category, productId) => {
        if (window.confirm('Bu ürünü silmek istediğinize emin misiniz?')) {
            setProducts(prev => {
                const updated = {
                    ...prev,
                    [category]: prev[category].filter(p => p.id !== productId)
                };
                localStorage.setItem('shopProducts', JSON.stringify(updated));
                return updated;
            });
        }
    };

    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const navigate = useNavigate();

    const addToCart = (product) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
            }
            return [...prev, { ...product, quantity: 1 }];
        });
        // Show a small notification or feedback could be nice, but for now just open cart or rely on badge
    };

    const removeFromCart = (productId) => {
        setCart(prev => prev.filter(item => item.id !== productId));
    };

    const updateQuantity = (productId, change) => {
        setCart(prev => prev.map(item => {
            if (item.id === productId) {
                const newQuantity = item.quantity + change;
                return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
            }
            return item;
        }));
    };

    const handleCheckout = () => {
        if (cart.length === 0) return;
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        navigate('/payment', { state: { totalAmount: total, cartItems: cart } });
    };

    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    const CartDrawer = () => (
        <>
            {isCartOpen && (
                <div
                    onClick={() => setIsCartOpen(false)}
                    style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 999 }}
                />
            )}
            <div style={{
                position: 'fixed', top: 0, right: 0, bottom: 0, width: '100%', maxWidth: '400px',
                backgroundColor: 'var(--color-surface)', zIndex: 1000,
                transform: isCartOpen ? 'translateX(0)' : 'translateX(100%)',
                transition: 'transform 0.3s ease-in-out',
                display: 'flex', flexDirection: 'column',
                boxShadow: '-4px 0 12px rgba(0,0,0,0.2)'
            }}>
                <div style={{ padding: '24px', borderBottom: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>Sepetim ({cart.length})</h2>
                    <button onClick={() => setIsCartOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--color-text)', cursor: 'pointer' }}>
                        <X size={24} />
                    </button>
                </div>

                <div style={{ flex: 1, overflowY: 'auto', padding: '24px' }}>
                    {cart.length === 0 ? (
                        <div style={{ textAlign: 'center', color: 'var(--color-text-secondary)', marginTop: '40px' }}>
                            <ShoppingBag size={48} style={{ marginBottom: '16px', opacity: 0.5 }} />
                            <p>Sepetiniz boş.</p>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            {cart.map(item => (
                                <div key={item.id} style={{ display: 'flex', gap: '16px' }}>
                                    <img src={item.image} alt={item.name} style={{ width: '80px', height: '80px', borderRadius: '8px', objectFit: 'cover' }} />
                                    <div style={{ flex: 1 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                                            <h4 style={{ fontWeight: 600 }}>{item.name}</h4>
                                            <button onClick={() => removeFromCart(item.id)} style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer' }}>
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                        <p style={{ color: 'var(--color-accent)', fontWeight: 600, marginBottom: '8px' }}>{item.price}₺</p>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', backgroundColor: '#333', width: 'fit-content', padding: '4px 8px', borderRadius: '4px' }}>
                                            <button onClick={() => updateQuantity(item.id, -1)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', display: 'flex' }}>
                                                <Minus size={14} />
                                            </button>
                                            <span style={{ fontSize: '0.9rem' }}>{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, 1)} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', display: 'flex' }}>
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div style={{ padding: '24px', borderTop: '1px solid var(--color-border)', backgroundColor: 'var(--color-surface)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontSize: '1.2rem', fontWeight: 700 }}>
                        <span>Toplam</span>
                        <span style={{ color: 'var(--color-success)' }}>{totalAmount}₺</span>
                    </div>
                    <button
                        onClick={handleCheckout}
                        disabled={cart.length === 0}
                        className="btn btn-primary"
                        style={{ width: '100%', justifyContent: 'center', opacity: cart.length === 0 ? 0.5 : 1 }}
                    >
                        Siparişi Tamamla
                    </button>
                </div>
            </div>
        </>
    );

    const Section = ({ title, items, categoryKey }) => {
        const isExpanded = expandedSections[categoryKey];
        const displayItems = isExpanded ? items : items.slice(0, 4);

        return (
            <div style={{ marginBottom: '48px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 600 }}>{title}</h2>
                    {items.length > 4 && (
                        <button
                            onClick={() => toggleSection(categoryKey)}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '4px',
                                background: 'none', border: 'none',
                                color: 'var(--color-accent)', cursor: 'pointer', fontSize: '0.9rem'
                            }}
                        >
                            {isExpanded ? 'Daha Az Göster' : 'Tümünü Gör'} <ChevronRight size={16} style={{ transform: isExpanded ? 'rotate(90deg)' : 'rotate(0)', transition: 'transform 0.2s' }} />
                        </button>
                    )}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '24px' }}>
                    {displayItems.map(product => (
                        <div key={product.id} className="card" style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                            <div style={{ position: 'relative', height: '200px' }}>
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                                <div style={{
                                    position: 'absolute', top: '12px', right: '12px',
                                    backgroundColor: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
                                    padding: '4px 8px', borderRadius: '4px',
                                    fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '4px'
                                }}>
                                    <Tag size={12} /> {product.category}
                                </div>
                            </div>
                            <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                <h3 style={{ fontSize: '1.1rem', marginBottom: '8px' }}>{product.name}</h3>
                                <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                    {editingProduct.id === product.id ? (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <input
                                                type="number"
                                                value={editingProduct.price}
                                                onChange={(e) => setEditingProduct({ ...editingProduct, price: e.target.value })}
                                                style={{ width: '80px', padding: '4px', borderRadius: '4px', border: '1px solid var(--color-accent)', background: '#222', color: 'white' }}
                                                autoFocus
                                            />
                                            <button onClick={() => savePrice(categoryKey, product.id)} style={{ color: 'var(--color-success)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.8rem' }}>Kaydet</button>
                                            <button onClick={cancelEditing} style={{ color: 'var(--color-text-muted)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.8rem' }}>İptal</button>
                                        </div>
                                    ) : (
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                            <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--color-success)' }}>
                                                {product.price}₺
                                            </span>
                                            <button
                                                onClick={() => startEditing(product)}
                                                style={{ background: 'none', border: 'none', color: 'var(--color-text-muted)', cursor: 'pointer', padding: '4px' }}
                                                title="Fiyatı Düzenle"
                                            >
                                                <Pencil size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteProduct(categoryKey, product.id)}
                                                style={{ background: 'none', border: 'none', color: 'var(--color-danger)', cursor: 'pointer', padding: '4px' }}
                                                title="Ürünü Sil"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    )}

                                    <button className="btn btn-primary" style={{ padding: '8px' }} onClick={() => addToCart(product)}>
                                        <ShoppingBag size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };


    return (
        <div className="container">
            <div style={{ marginBottom: '40px', textAlign: 'center', position: 'relative' }}>
                <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Mağaza</h1>
                <p style={{ color: 'var(--color-text-secondary)', maxWidth: '600px', margin: '0 auto', marginBottom: '24px' }}>
                    Antrenmanını bir üst seviyeye taşıyacak en kaliteli ekipmanlar, takviyeler ve spor giyim ürünleri.
                </p>

                <button
                    onClick={() => setShowAddModal(true)}
                    className="btn btn-outline"
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                    <Plus size={18} /> Ürün Ekle
                </button>
            </div>

            {/* Add Product Modal */}
            {showAddModal && (
                <div style={{
                    position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.8)', zIndex: 2000,
                    display: 'flex', alignItems: 'center', justifyContent: 'center', backdropFilter: 'blur(4px)', padding: '16px'
                }}>
                    <div className="card" style={{ maxWidth: '500px', width: '100%', position: 'relative' }}>
                        <button
                            onClick={() => setShowAddModal(false)}
                            style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', color: 'var(--color-text-muted)', cursor: 'pointer' }}
                        >
                            <X size={24} />
                        </button>

                        <h2 style={{ marginBottom: '24px' }}>Yeni Ürün Ekle</h2>

                        <form onSubmit={handleAddProduct} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem' }}>Ürün Adı</label>
                                <input
                                    type="text"
                                    required
                                    value={newProduct.name}
                                    onChange={e => setNewProduct({ ...newProduct, name: e.target.value })}
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #333', backgroundColor: '#1a1a1a', color: 'white' }}
                                />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem' }}>Fiyat (₺)</label>
                                    <input
                                        type="number"
                                        required
                                        value={newProduct.price}
                                        onChange={e => setNewProduct({ ...newProduct, price: e.target.value })}
                                        style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #333', backgroundColor: '#1a1a1a', color: 'white' }}
                                    />
                                </div>
                                <div>
                                    <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem' }}>Kategori Etiketi</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="Örn: Protein, Snack"
                                        value={newProduct.category}
                                        onChange={e => setNewProduct({ ...newProduct, category: e.target.value })}
                                        style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #333', backgroundColor: '#1a1a1a', color: 'white' }}
                                    />
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem' }}>Bölüm</label>
                                <select
                                    value={newProduct.section}
                                    onChange={e => setNewProduct({ ...newProduct, section: e.target.value })}
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #333', backgroundColor: '#1a1a1a', color: 'white' }}
                                >
                                    <option value="supplements">Protein & Takviyeler</option>
                                    <option value="snacks">Sağlıklı Atıştırmalıklar</option>
                                    <option value="clothing">Spor Giyim</option>
                                </select>
                            </div>

                            <div>
                                <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.875rem' }}>Görsel URL</label>
                                <input
                                    type="url"
                                    placeholder="https://..."
                                    value={newProduct.image}
                                    onChange={e => setNewProduct({ ...newProduct, image: e.target.value })}
                                    style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #333', backgroundColor: '#1a1a1a', color: 'white' }}
                                />
                            </div>

                            <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                                <button type="button" onClick={() => setShowAddModal(false)} className="btn btn-outline" style={{ flex: 1 }}>İptal</button>
                                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Ekle</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}


            <Section title="Protein & Takviyeler" items={products.supplements} categoryKey="supplements" />
            <Section title="Sağlıklı Atıştırmalıklar" items={products.snacks} categoryKey="snacks" />
            <Section title="Spor Giyim" items={products.clothing} categoryKey="clothing" />

            <CartDrawer />

            <button
                onClick={() => setIsCartOpen(true)}
                style={{
                    position: 'fixed', bottom: '32px', right: '32px',
                    backgroundColor: 'var(--color-accent)', color: 'white',
                    width: '64px', height: '64px', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(229, 9, 20, 0.4)',
                    border: 'none', cursor: 'pointer', zIndex: 990
                }}
            >
                <ShoppingCart size={28} />
                {cart.length > 0 && (
                    <div style={{
                        position: 'absolute', top: '-4px', right: '-4px',
                        backgroundColor: 'white', color: 'var(--color-accent)',
                        width: '24px', height: '24px', borderRadius: '50%',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '0.9rem', fontWeight: 'bold'
                    }}>
                        {cart.reduce((sum, item) => sum + item.quantity, 0)}
                    </div>
                )}
            </button>
        </div>
    );
};

export default Shop;
