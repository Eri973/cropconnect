import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Package, Heart, MapPin, MessageCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import ChatModal from '../components/ChatModal';
import './Dashboard.css';

import { useCart } from '../context/CartContext';
const BuyerDashboard = () => {
    const navigate = useNavigate();
    const [name, setName] = useState('Buyer');
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [activeChat, setActiveChat] = useState(null);
    const { orders, farmers, savedFarmers, messages } = useCart();

    useEffect(() => {
        const storedName = localStorage.getItem('userName');
        if (storedName) setName(storedName);
    }, []);

    const savedFarmerObjects = farmers.filter(f => savedFarmers.includes(f.id));

    return (
        <div className="dashboard-container">
            <div className="dashboard-content">
                <header className="dashboard-header">
                    <h1>Welcome, {name}</h1>
                    <p>Ready to shop for fresh produce?</p>
                </header>

                <div className="dashboard-sections">
                    <section className="dashboard-section">
                        <h2>Quick Actions</h2>
                        <div className="action-grid">
                            <div className="action-card" onClick={() => navigate('/marketplace')}>
                                <span className="icon"><ShoppingBag size={32} /></span>
                                <h3>Go to Marketplace</h3>
                                <p>Browse fresh crops from local farmers</p>
                            </div>

                            <div className="action-card">
                                <span className="icon"><Heart size={32} /></span>
                                <h3>Saved Farmers</h3>
                                <p>View your favorite sellers</p>
                            </div>
                        </div>
                    </section>

                    <section className="dashboard-section">
                        <h2><Package size={20} style={{ display: 'inline', marginRight: '0.5rem' }} />Recent Orders</h2>
                        {orders.length > 0 ? (
                            <div className="orders-list">
                                {orders.map(order => (
                                    <div key={order.id} className="order-item-card">
                                        <div className="order-details">
                                            <div className="order-main">
                                                <span className="order-id">{order.id}</span>
                                                <span className="order-date">{order.date}</span>
                                            </div>
                                            <div className="order-items-subset">
                                                {order.items.slice(0, 2).map((item, i) => (
                                                    <span key={i}>{item.name}{i < 1 && order.items.length > 1 ? ', ' : ''}</span>
                                                ))}
                                                {order.items.length > 2 && <span> +{order.items.length - 2} more</span>}
                                            </div>
                                        </div>
                                        <div className="order-meta">
                                            <span className="order-amount">₦{order.total.toLocaleString()}</span>
                                            <span className={`order-status ${order.status.toLowerCase().replace(' ', '-')}`}>
                                                {order.status}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="empty-orders">
                                <p>You haven't placed any orders yet.</p>
                                <button className="btn-primary" onClick={() => navigate('/marketplace')}>
                                    Start Shopping
                                </button>
                            </div>
                        )}
                    </section>

                    <section className="dashboard-section">
                        <h2><MessageCircle size={20} style={{ display: 'inline', marginRight: '0.5rem' }} />My Conversations</h2>
                        <div className="orders-list">
                            {(() => {
                                const myPhone = localStorage.getItem('userPhone');
                                const myId = localStorage.getItem('farmerId'); // Usually null for buyers

                                // Group messages by the "other" person (Partner)
                                const conversations = {};

                                (messages || []).forEach(msg => {
                                    if (!msg) return;

                                    const amISender = (msg.senderPhone === myPhone) || (myId && String(msg.senderId) === String(myId));

                                    let partnerKey, partnerName, partnerId;

                                    if (amISender) {
                                        // I sent it. Partner is receiver.
                                        partnerKey = msg.receiverId || msg.receiverPhone;
                                        partnerName = msg.receiverName;
                                        partnerId = msg.receiverId;
                                    } else {
                                        // I received it. Partner is sender.
                                        partnerKey = msg.senderId || msg.senderPhone;
                                        partnerName = msg.senderName;
                                        partnerId = msg.senderId;
                                    }

                                    if (!partnerKey) return;

                                    if (!conversations[partnerKey] || new Date(msg.timestamp) > new Date(conversations[partnerKey].lastMsg.timestamp)) {
                                        conversations[partnerKey] = {
                                            id: partnerId || partnerKey,
                                            name: partnerName || 'Farmer',
                                            lastMsg: msg
                                        };
                                    }
                                });

                                const convList = Object.values(conversations).sort((a, b) =>
                                    new Date(b.lastMsg.timestamp) - new Date(a.lastMsg.timestamp)
                                );

                                return convList.length > 0 ? convList.map(conv => (
                                    <div key={conv.id} className="order-item-card" onClick={() => {
                                        setActiveChat({ id: conv.id, name: conv.name });
                                        setIsChatOpen(true);
                                    }} style={{ cursor: 'pointer', borderLeft: conv.lastMsg.read || conv.lastMsg.senderPhone === myPhone ? '1px solid #eee' : '4px solid #32FF7E' }}>
                                        <div className="order-details">
                                            <div className="order-main">
                                                <span className="order-id" style={{ background: '#e9f5ee', color: '#2d6a4f' }}>Farmer: {conv.name}</span>
                                                <span className="order-date">{new Date(conv.lastMsg.timestamp).toLocaleDateString()}</span>
                                            </div>
                                            <div className="order-items-subset" style={{
                                                fontStyle: 'italic',
                                                opacity: conv.lastMsg.read || conv.lastMsg.senderPhone === myPhone ? 0.7 : 1,
                                                fontWeight: conv.lastMsg.read || conv.lastMsg.senderPhone === myPhone ? 'normal' : '600'
                                            }}>
                                                "{conv.lastMsg.text.substring(0, 60)}{conv.lastMsg.text.length > 60 ? '...' : ''}"
                                                {!conv.lastMsg.read && conv.lastMsg.receiverPhone === myPhone && <span className="unread-dot" style={{ display: 'inline-block', width: '8px', height: '8px', background: '#2ecc71', borderRadius: '50%', marginLeft: '8px' }}></span>}
                                            </div>
                                        </div>
                                        <div className="order-meta">
                                            <button className="btn-primary-small" style={{ background: '#2d6a4f' }}>Open Chat</button>
                                        </div>
                                    </div>
                                )) : (
                                    <p style={{ textAlign: 'center', color: '#95a5a6', padding: '1rem' }}>You haven't messaged any farmers yet.</p>
                                );
                            })()}
                        </div>
                    </section>

                    <section className="dashboard-section">
                        <h2><Heart size={20} style={{ display: 'inline', marginRight: '0.5rem' }} />My Saved Farmers</h2>
                        {savedFarmerObjects.length > 0 ? (
                            <div className="orders-list">
                                {savedFarmerObjects.map(farmer => (
                                    <div key={farmer.id} className="order-item-card" onClick={() => navigate(`/farmer/${farmer.id}`)} style={{ cursor: 'pointer' }}>
                                        <div className="order-details">
                                            <img src={farmer.image} alt={farmer.name} style={{ width: '60px', height: '60px', borderRadius: '8px', objectFit: 'cover', marginRight: '1rem' }} />
                                            <div className="order-main">
                                                <span style={{ fontWeight: 700 }}>{farmer.name}</span>
                                                <span className="order-date"><MapPin size={14} style={{ display: 'inline', marginRight: '0.25rem' }} />{farmer.location}</span>
                                            </div>
                                        </div>
                                        <div className="order-meta">
                                            <button className="btn-primary-small" style={{ fontSize: '0.8rem' }}>Visit Store</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="empty-state">
                                <p>You haven't followed any farmers yet.</p>
                                <button className="btn-ghost" onClick={() => navigate('/marketplace')}>Find Farmers</button>
                            </div>
                        )}
                    </section>
                </div>
            </div>
            {isChatOpen && activeChat && (
                <ChatModal
                    isOpen={isChatOpen}
                    onClose={() => setIsChatOpen(false)}
                    partnerId={activeChat.id}
                    partnerName={activeChat.name}
                />
            )}
        </div>
    );
};

export default BuyerDashboard;
