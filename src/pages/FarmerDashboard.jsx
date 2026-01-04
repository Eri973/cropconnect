import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tractor, Package, Truck, User, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import ChatModal from '../components/ChatModal';
import { farmers } from '../data';
import './FarmerDashboard.css';

const FarmerDashboard = () => {
    const navigate = useNavigate();
    const {
        orders,
        updateOrderStatus,
        allProducts,
        addProduct,
        updateProduct,
        deleteProduct,
        withdrawals,
        requestWithdrawal,
        getFarmerWithdrawnAmount,
        messages
    } = useCart();
    const [name, setName] = useState('Farmer');
    const [isProductModalOpen, setIsProductModalOpen] = useState(false);
    const [isWithdrawModalOpen, setIsWithdrawModalOpen] = useState(false);
    const [isReplyModalOpen, setIsReplyModalOpen] = useState(false);
    const [replyTo, setReplyTo] = useState(null);
    const [editingProduct, setEditingProduct] = useState(null);
    const [imagePreview, setImagePreview] = useState(null);
    const [productForm, setProductForm] = useState({
        name: '',
        price: '',
        unit: 'kg',
        category: 'Vegetables',
        image: 'https://images.unsplash.com/photo-1518977676601-b53f02bad67b?auto=format&fit=crop&w=800'
    });
    const [withdrawForm, setWithdrawForm] = useState({
        amount: '',
        bankName: '',
        accountNumber: '',
        accountName: ''
    });

    useEffect(() => {
        const storedName = localStorage.getItem('userName');
        if (storedName) setName(storedName);

        // Ensure farmerId exists for newly signed up farmers
        if (!localStorage.getItem('farmerId')) {
            localStorage.setItem('farmerId', '1');
        }
    }, []);

    // Get current farmer ID from localStorage
    const storedFarmerId = Number(localStorage.getItem('farmerId')) || 1;

    // Filter products for this farmer
    const myProducts = (allProducts || []).filter(p => p.farmerId === storedFarmerId);

    // Filter orders to only show those that contain this farmer's products
    const farmerOrders = (orders || []).filter(order =>
        order && order.items && Array.isArray(order.items) &&
        order.items.some(item => item.farmerId === storedFarmerId)
    );

    // Filter withdrawals for this farmer
    const myWithdrawals = (withdrawals || []).filter(w => w && w.farmerId === storedFarmerId);

    // Calculate accurate earnings: Sum of (price * quantity) for only THIS farmer's items in delivered orders
    const totalEarnings = (orders || [])
        .filter(o => o && o.status === 'Delivered' && o.items)
        .reduce((sum, o) => {
            const farmerItemsTotal = o.items
                .filter(item => item.farmerId === storedFarmerId)
                .reduce((itemSum, item) => itemSum + (item.price * item.quantity), 0);
            return sum + farmerItemsTotal;
        }, 0);

    const withdrawnAmount = getFarmerWithdrawnAmount(storedFarmerId);
    const availableBalance = totalEarnings - withdrawnAmount;

    const handleWithdraw = (e) => {
        e.preventDefault();
        const amount = Number(withdrawForm.amount);

        if (amount > availableBalance) {
            alert('Insufficient balance for this withdrawal.');
            return;
        }

        requestWithdrawal({
            id: 'WIT-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
            farmerId: storedFarmerId,
            amount: amount,
            date: new Date().toLocaleDateString(),
            status: 'Processing',
            bankDetails: {
                bank: withdrawForm.bankName,
                account: withdrawForm.accountNumber,
                name: withdrawForm.accountName
            }
        });

        setIsWithdrawModalOpen(false);
        setWithdrawForm({ amount: '', bankName: '', accountNumber: '', accountName: '' });
        alert('Withdrawal request submitted successfully!');
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Check file size (max 2MB)
            if (file.size > 2 * 1024 * 1024) {
                alert('Image size should be less than 2MB');
                return;
            }

            const reader = new FileReader();
            reader.onloadend = () => {
                const imageData = reader.result;
                setImagePreview(imageData);
                setProductForm(prev => ({ ...prev, image: imageData }));
            };
            reader.readAsDataURL(file);
        }
    };

    const openModal = (product = null) => {
        if (product) {
            setEditingProduct(product);
            setProductForm({ ...product });
            setImagePreview(product.image);
        } else {
            setEditingProduct(null);
            setImagePreview(null);
            setProductForm({
                name: '',
                price: '',
                unit: 'kg',
                category: 'Vegetables',
                image: 'https://images.unsplash.com/photo-1518977676601-b53f02bad67b?auto=format&fit=crop&w=800'
            });
        }
        setIsProductModalOpen(true);
    };

    const handleSaveProduct = (e) => {
        e.preventDefault();
        const pData = {
            ...productForm,
            price: Number(productForm.price),
            id: editingProduct ? editingProduct.id : Date.now(),
            farmerId: Number(localStorage.getItem('farmerId')) || 1
        };

        console.log('Saving product:', pData); // Debug log

        if (editingProduct) {
            updateProduct(pData);
        } else {
            addProduct(pData);
        }

        setIsProductModalOpen(false);
        setImagePreview(null);
    };

    const handleUpdateStatus = (orderId, status) => {
        updateOrderStatus(orderId, status);
    };

    // Calculate Analytics
    const categoryPerformance = farmerOrders.reduce((acc, order) => {
        order.items.forEach(item => {
            if (item.farmerId === storedFarmerId) {
                acc[item.category] = (acc[item.category] || 0) + (item.price * item.quantity);
            }
        });
        return acc;
    }, {});

    const topCategory = Object.entries(categoryPerformance).sort((a, b) => b[1] - a[1])[0] || ['None', 0];

    const monthlyData = [
        { month: 'Oct', revenue: totalEarnings * 0.15 },
        { month: 'Nov', revenue: totalEarnings * 0.25 },
        { month: 'Dec', revenue: totalEarnings * 0.60 }
    ];

    const maxMonthlyRevenue = Math.max(...monthlyData.map(d => d.revenue), 1);

    return (
        <div className="dashboard-container">
            <div className="dashboard-content">
                <header className="dashboard-header" style={{ background: 'linear-gradient(135deg, #1b4332, #2d6a4f)' }}>
                    <div>
                        <h1>Farmer Center: {name}</h1>
                        <button
                            onClick={() => navigate('/farmer-profile')}
                            style={{
                                background: 'rgba(255,255,255,0.2)',
                                border: '1px solid white',
                                color: 'white',
                                padding: '0.4rem 0.8rem',
                                borderRadius: '6px',
                                fontSize: '0.85rem',
                                cursor: 'pointer',
                                marginTop: '0.5rem',
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: '0.3rem'
                            }}
                        >
                            <User size={14} />
                            Manage Farm Profile
                        </button>
                    </div>
                    <div className="earnings-display" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.5rem' }}>
                        <div>Verified Total: <span style={{ opacity: 0.8 }}>₦{totalEarnings.toLocaleString()}</span></div>
                        <div style={{ fontSize: '1.2rem', fontWeight: '800' }}>Available: <span>₦{availableBalance.toLocaleString()}</span></div>
                        <button
                            className="btn-primary-small"
                            style={{ background: '#40916c', border: 'none', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}
                            onClick={() => setIsWithdrawModalOpen(true)}
                            disabled={availableBalance <= 0}
                        >
                            Withdraw Funds
                        </button>
                    </div>
                </header>

                <div className="dashboard-sections">
                    <section className="dashboard-section" style={{ gridColumn: '1 / -1', marginBottom: '1rem' }}>
                        <h2><MessageCircle size={20} style={{ display: 'inline', marginRight: '0.5rem' }} />Message Center</h2>
                        <div className="orders-list">
                            {(() => {
                                const myPhone = localStorage.getItem('userPhone');
                                const myId = localStorage.getItem('farmerId');

                                // Group messages by the "other" person (Partner)
                                const conversations = {};

                                (messages || []).forEach(msg => {
                                    if (!msg) return;

                                    const amISender = (msg.senderPhone === myPhone) || (myId && String(msg.senderId) === String(myId));

                                    let partnerKey, partnerName, partnerId;

                                    if (amISender) {
                                        // I sent it. Partner is receiver.
                                        partnerKey = msg.receiverPhone || msg.receiverId;
                                        partnerName = msg.receiverName;
                                        partnerId = msg.receiverId;
                                    } else {
                                        // I received it. Partner is sender.
                                        partnerKey = msg.senderPhone || msg.senderId;
                                        partnerName = msg.senderName;
                                        partnerId = msg.senderId;
                                    }

                                    if (!conversations[partnerKey] || new Date(msg.timestamp) > new Date(conversations[partnerKey].lastMsg.timestamp)) {
                                        conversations[partnerKey] = {
                                            partnerId: partnerId || partnerKey, // Use key as fallback
                                            partnerName: partnerName || 'Guest User',
                                            partnerKey,
                                            lastMsg: msg
                                        };
                                    }
                                });

                                const convList = Object.values(conversations).sort((a, b) =>
                                    new Date(b.lastMsg.timestamp) - new Date(a.lastMsg.timestamp)
                                );

                                if (convList.length === 0) {
                                    return <p style={{ textAlign: 'center', color: '#95a5a6', padding: '2rem' }}>No messages yet. Buyers will reach out here.</p>;
                                }

                                return convList.map(conv => (
                                    <div key={conv.partnerKey} className="order-item-card" onClick={() => {
                                        setReplyTo({
                                            id: conv.partnerId,
                                            name: conv.partnerName
                                        });
                                        setIsReplyModalOpen(true);
                                    }} style={{ cursor: 'pointer', borderLeft: conv.lastMsg.read ? '1px solid #eee' : '4px solid #32FF7E' }}>
                                        <div className="order-details">
                                            <div className="order-main">
                                                <span className="order-id" style={{ background: '#e9f5ee', color: '#2d6a4f' }}>
                                                    {conv.partnerName}
                                                </span>
                                                <span className="order-date">
                                                    {new Date(conv.lastMsg.timestamp).toLocaleDateString()}
                                                </span>
                                            </div>
                                            <div className="order-items-subset" style={{
                                                fontStyle: 'italic',
                                                color: conv.lastMsg.read ? '#7f8c8d' : '#1b4332',
                                                fontWeight: conv.lastMsg.read ? 'normal' : '600'
                                            }}>
                                                "{conv.lastMsg.text.substring(0, 80)}{conv.lastMsg.text.length > 80 ? '...' : ''}"
                                                {!conv.lastMsg.read && <span style={{ color: '#2ecc71', fontSize: '0.7rem', marginLeft: '10px' }}>● New Message</span>}
                                            </div>
                                        </div>
                                        <div className="order-meta">
                                            <button className="btn-primary-small" style={{ background: '#2d6a4f' }}>Open Chat</button>
                                        </div>
                                    </div>
                                ));
                            })()}
                        </div>
                    </section>

                    <section className="dashboard-section" style={{ gridColumn: '1 / -1', marginBottom: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h2>Withdrawal History</h2>
                            <span style={{ fontSize: '0.85rem', color: '#7f8c8d' }}>Total Withdrawn: ₦{withdrawnAmount.toLocaleString()}</span>
                        </div>
                        <div className="orders-list">
                            {myWithdrawals.length > 0 ? (
                                myWithdrawals.map(w => (
                                    <div key={w.id} className="order-item-card" style={{ borderLeft: '4px solid #2d6a4f' }}>
                                        <div className="order-details">
                                            <div className="order-main">
                                                <span className="order-id">{w.id}</span>
                                                <span className="order-date">{w.date}</span>
                                            </div>
                                            <div className="order-items-subset">
                                                Bank: {w.bankDetails.bank} • Account: {w.bankDetails.account}
                                            </div>
                                        </div>
                                        <div className="order-meta">
                                            <span className="order-amount" style={{ color: '#2d6a4f' }}>- ₦{w.amount.toLocaleString()}</span>
                                            <span className={`order-status ${w.status.toLowerCase()}`}>{w.status}</span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p style={{ textAlign: 'center', color: '#95a5a6', padding: '1rem' }}>No withdrawals yet.</p>
                            )}
                        </div>
                    </section>

                    <section className="dashboard-section" style={{ gridColumn: '1 / -1' }}>
                        <div className="section-header">
                            <h2>📊 Performance Analytics</h2>
                            <div className="analytics-badges">
                                <span className="badge">Bestseller: <strong>{topCategory[0]}</strong></span>
                                <span className="badge">Conversion: <strong>84%</strong></span>
                            </div>
                        </div>
                        <div className="analytics-grid">
                            <div className="analytics-card main">
                                <h3>Revenue Trend (Last 3 Months)</h3>
                                <div className="chart-container">
                                    {monthlyData.map(data => (
                                        <div key={data.month} className="chart-bar-wrap">
                                            <div
                                                className="chart-bar"
                                                style={{ height: `${(data.revenue / maxMonthlyRevenue) * 100}%` }}
                                            >
                                                <span className="bar-value">₦{data.revenue.toLocaleString()}</span>
                                            </div>
                                            <span className="bar-label">{data.month}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="analytics-card stats">
                                <div className="stat-item">
                                    <label>Order Fulfillment Rate</label>
                                    <div className="progress-bg"><div className="progress-fg" style={{ width: '92%' }}></div></div>
                                    <span>92% (Excellent)</span>
                                </div>
                                <div className="stat-item">
                                    <label>Customer Rating</label>
                                    <div className="stars">⭐⭐⭐⭐⭐ 4.9/5</div>
                                </div>
                                <div className="stat-item">
                                    <label>Market Reach</label>
                                    <p style={{ margin: 0, fontSize: '0.9rem', color: '#666' }}>Most popular in <strong>Lagos</strong> and <strong>Abuja</strong>.</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className="dashboard-section">
                        <div className="section-header">
                            <h2><Package size={20} style={{ display: 'inline', marginRight: '0.5rem' }} />Inventory Management</h2>
                            <button className="btn-primary-small" onClick={() => openModal()}>+ List New Crop</button>
                        </div>
                        <div className="orders-list">
                            {myProducts.map(product => (
                                <div key={product.id} className="order-item-card">
                                    <div className="order-details">
                                        <div className="order-main">
                                            <span style={{ fontWeight: 700 }}>{product.name}</span>
                                            <span className="order-date">₦{product.price}/{product.unit}</span>
                                        </div>
                                        <div className="order-items-subset">{product.category}</div>
                                    </div>
                                    <div className="order-meta">
                                        <button className="btn-ghost" onClick={() => openModal(product)} style={{ fontSize: '0.8rem' }}>Edit</button>
                                        <button className="btn-ghost" onClick={() => deleteProduct(product.id)} style={{ fontSize: '0.8rem', color: '#e74c3c' }}>Delete</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="dashboard-section">
                        <h2><Truck size={20} style={{ display: 'inline', marginRight: '0.5rem' }} />Order Fulfilment</h2>
                        {farmerOrders.length > 0 ? (
                            <div className="orders-list">
                                {farmerOrders.map(order => {
                                    const hisItems = order.items.filter(item => item.farmerId === storedFarmerId);
                                    const hisTotal = hisItems.reduce((s, i) => s + (i.price * i.quantity), 0);

                                    return (
                                        <div key={order.id} className="order-item-card">
                                            <div className="order-details">
                                                <div className="order-main">
                                                    <span className="order-id">{order.id}</span>
                                                    <span className="order-date">{order.date}</span>
                                                </div>
                                                <div className="order-items-subset" style={{ color: '#2d6a4f', fontWeight: '600' }}>
                                                    {hisItems.map(i => `${i.quantity}x ${i.name}`).join(', ')}
                                                </div>
                                                <div style={{ fontSize: '0.8rem', color: '#7f8c8d', marginTop: '0.2rem' }}>
                                                    Customer: {order.customer?.fullName || 'Guest'} • {order.customer?.city || 'No Location'}
                                                </div>
                                            </div>
                                            <div className="order-meta">
                                                <span className="order-amount">₦{hisTotal.toLocaleString()}</span>
                                                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                                                    <select
                                                        className={`order-status ${order.status.toLowerCase().replace(' ', '-')}`}
                                                        value={order.status}
                                                        onChange={(e) => handleUpdateStatus(order.id, e.target.value)}
                                                        style={{ border: 'none', cursor: 'pointer', borderRadius: '4px' }}
                                                    >
                                                        <option value="Pending Delivery">Pending</option>
                                                        <option value="Processing">Processing</option>
                                                        <option value="Shipped">Shipped</option>
                                                        <option value="Delivered">Delivered</option>
                                                        <option value="Cancelled">Cancelled</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="empty-state">
                                <p>No orders yet. Sit tight, the harvest is coming!</p>
                            </div>
                        )}
                    </section>
                </div>
            </div>

            {isProductModalOpen && (
                <div className="modal-overlay" onClick={() => setIsProductModalOpen(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>{editingProduct ? 'Edit Listing' : 'List New Crop'}</h3>
                            <button className="close-btn" onClick={() => setIsProductModalOpen(false)}>×</button>
                        </div>
                        <form onSubmit={handleSaveProduct} className="modal-form">
                            <div className="form-group">
                                <label>What are you selling?</label>
                                <input
                                    type="text"
                                    value={productForm.name}
                                    onChange={e => setProductForm({ ...productForm, name: e.target.value })}
                                    placeholder="e.g. Fresh Red Tomatoes"
                                    required
                                />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div className="form-group">
                                    <label>Price (₦)</label>
                                    <input
                                        type="number"
                                        value={productForm.price}
                                        onChange={e => setProductForm({ ...productForm, price: e.target.value })}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Unit</label>
                                    <select value={productForm.unit} onChange={e => setProductForm({ ...productForm, unit: e.target.value })}>
                                        <option value="kg">kilogram (kg)</option>
                                        <option value="tuber">Tuber</option>
                                        <option value="bundle">Bundle</option>
                                        <option value="bag">Bag</option>
                                    </select>
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Category</label>
                                <select value={productForm.category} onChange={e => setProductForm({ ...productForm, category: e.target.value })}>
                                    <option value="Vegetables">Vegetables</option>
                                    <option value="Food Crops">Food Crops</option>
                                    <option value="Fruits">Fruits</option>
                                    <option value="Spices & Others">Spices & Others</option>
                                </select>
                            </div>
                            <div className="form-group">
                                <label>Product Image</label>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                    {imagePreview && (
                                        <div style={{ position: 'relative', width: '100%', maxWidth: '300px', margin: '0 auto' }}>
                                            <img
                                                src={imagePreview}
                                                alt="Preview"
                                                style={{
                                                    width: '100%',
                                                    height: '200px',
                                                    objectFit: 'cover',
                                                    borderRadius: '8px',
                                                    border: '2px solid #e0e0e0'
                                                }}
                                            />
                                        </div>
                                    )}
                                    <label
                                        htmlFor="image-upload"
                                        style={{
                                            display: 'inline-block',
                                            padding: '0.75rem 1.5rem',
                                            background: '#f0f0f0',
                                            border: '2px dashed #2d6a4f',
                                            borderRadius: '8px',
                                            cursor: 'pointer',
                                            textAlign: 'center',
                                            transition: 'all 0.2s',
                                            fontWeight: '500'
                                        }}
                                        onMouseEnter={(e) => e.target.style.background = '#e8f5e9'}
                                        onMouseLeave={(e) => e.target.style.background = '#f0f0f0'}
                                    >
                                        📸 {imagePreview ? 'Change Image' : 'Upload Image'}
                                    </label>
                                    <input
                                        id="image-upload"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageUpload}
                                        style={{ display: 'none' }}
                                    />
                                    <p style={{ fontSize: '0.75rem', color: '#666', margin: 0 }}>
                                        Max size: 2MB. Supported: JPG, PNG, WebP
                                    </p>
                                </div>
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn-secondary" onClick={() => setIsProductModalOpen(false)}>Cancel</button>
                                <button type="submit" className="btn-submit">Save Listing</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            {isWithdrawModalOpen && (
                <div className="modal-overlay" onClick={() => setIsWithdrawModalOpen(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>Withdraw Earnings</h3>
                            <button className="close-btn" onClick={() => setIsWithdrawModalOpen(false)}>×</button>
                        </div>
                        <form onSubmit={handleWithdraw} className="modal-form">
                            <div className="form-group">
                                <label>Available Balance: ₦{availableBalance.toLocaleString()}</label>
                                <input
                                    type="number"
                                    value={withdrawForm.amount}
                                    onChange={e => setWithdrawForm({ ...withdrawForm, amount: e.target.value })}
                                    placeholder="Amount to withdraw"
                                    max={availableBalance}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Bank Name</label>
                                <input
                                    type="text"
                                    value={withdrawForm.bankName}
                                    onChange={e => setWithdrawForm({ ...withdrawForm, bankName: e.target.value })}
                                    placeholder="e.g. Zenith Bank"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Account Number</label>
                                <input
                                    type="text"
                                    value={withdrawForm.accountNumber}
                                    onChange={e => setWithdrawForm({ ...withdrawForm, accountNumber: e.target.value })}
                                    placeholder="10 Digits"
                                    maxLength="10"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Account Name</label>
                                <input
                                    type="text"
                                    value={withdrawForm.accountName}
                                    onChange={e => setWithdrawForm({ ...withdrawForm, accountName: e.target.value })}
                                    placeholder="Full Name as on Account"
                                    required
                                />
                            </div>
                            <div className="modal-actions">
                                <button type="button" className="btn-secondary" onClick={() => setIsWithdrawModalOpen(false)}>Cancel</button>
                                <button type="submit" className="btn-submit" style={{ background: '#2d6a4f' }}>Request Transfer</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
            {isReplyModalOpen && replyTo && (
                <ChatModal
                    isOpen={isReplyModalOpen}
                    onClose={() => setIsReplyModalOpen(false)}
                    partnerId={replyTo.id}
                    partnerName={replyTo.name}
                />
            )}
        </div>
    );
};

export default FarmerDashboard;
