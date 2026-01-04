import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { MapPin, CreditCard, Lock } from 'lucide-react';
import PaymentModal from '../components/PaymentModal';
import './Checkout.css';

const Checkout = () => {
    const { cart, cartTotal, clearCart, addOrder } = useCart();
    const navigate = useNavigate();

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);

    const deliveryFee = 1500;
    const tax = Math.round(cartTotal * 0.075);
    const finalTotal = cartTotal + deliveryFee + tax;

    // Auto-fill user details if logged in
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        state: '',
        paymentMethod: 'card'
    });

    useEffect(() => {
        // Redirect if cart is empty (only if not currently submitting)
        if (cart.length === 0 && !isSubmitting) {
            navigate('/marketplace');
            return;
        }

        // Try to pre-fill from user settings if we had them, 
        // for now just name from generic auth
        const savedName = localStorage.getItem('userName');
        if (savedName) {
            setFormData(prev => ({ ...prev, fullName: savedName }));
        }

        // Pre-fill phone if from signup/login
        const savedPhone = localStorage.getItem('userPhone');
        if (savedPhone) {
            setFormData(prev => ({ ...prev, phone: savedPhone }));
        }

        // Pre-fill location if from signup
        const savedLocation = localStorage.getItem('userLocation');
        if (savedLocation) {
            setFormData(prev => ({ ...prev, city: savedLocation }));
        }

    }, [cart, navigate]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleConfirmPayment = () => {
        setShowPaymentModal(false);
        processOrder();
    };

    const processOrder = async () => {
        setIsSubmitting(true);
        const orderData = {
            id: 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
            items: [...cart],
            total: finalTotal,
            status: 'Pending Delivery',
            paymentMethod: formData.paymentMethod,
            customer: formData,
            customerPhone: localStorage.getItem('userPhone') || formData.phone
        };

        try {
            const result = await api.placeOrder(orderData);
            addOrder(result);
            clearCart();
            navigate('/order-success', { state: { order: result } });
        } catch (error) {
            console.error('Order placement failed:', error);
            alert('Failed to place order. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (formData.paymentMethod === 'cash') {
            processOrder();
        } else {
            setShowPaymentModal(true);
        }
    };

    return (
        <div className="checkout-container">
            {showPaymentModal && (
                <PaymentModal
                    amount={finalTotal}
                    onConfirm={handleConfirmPayment}
                    onCancel={() => setShowPaymentModal(false)}
                />
            )}
            <h1 className="checkout-title">Checkout</h1>

            <div className="checkout-layout">
                <form id="checkout-form" onSubmit={handleSubmit}>
                    <div className="checkout-form-section">
                        <h3><MapPin size={18} style={{ display: 'inline', marginRight: '0.5rem' }} />Shipping Details</h3>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Phone</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>
                        <div className="form-group">
                            <label>Address</label>
                            <input
                                type="text"
                                name="address"
                                placeholder="Street address, apartment, etc."
                                value={formData.address}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-row">
                            <div className="form-group">
                                <label>City</label>
                                <input
                                    type="text"
                                    name="city"
                                    value={formData.city}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>State</label>
                                <select
                                    name="state"
                                    value={formData.state}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select State</option>
                                    <option value="Lagos">Lagos</option>
                                    <option value="Oyo">Oyo</option>
                                    <option value="Abuja">Abuja</option>
                                    <option value="Rivers">Rivers</option>
                                    <option value="Kano">Kano</option>
                                    <option value="Plateau">Plateau</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="checkout-form-section">
                        <h3><CreditCard size={18} style={{ display: 'inline', marginRight: '0.5rem' }} />Payment Method</h3>
                        <div className="form-group">
                            <div style={{ display: 'flex', gap: '2rem' }}>
                                <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="card"
                                        checked={formData.paymentMethod === 'card'}
                                        onChange={handleChange}
                                        style={{ width: 'auto' }}
                                    />
                                    Credit/Debit Card
                                </label>
                                <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="transfer"
                                        checked={formData.paymentMethod === 'transfer'}
                                        onChange={handleChange}
                                        style={{ width: 'auto' }}
                                    />
                                    Bank Transfer
                                </label>
                                <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="cash"
                                        checked={formData.paymentMethod === 'cash'}
                                        onChange={handleChange}
                                        style={{ width: 'auto' }}
                                    />
                                    Cash on Delivery
                                </label>
                            </div>
                        </div>
                    </div>
                </form>

                <div className="order-summary-card">
                    <h3>Order Summary</h3>
                    <div className="summary-items">
                        {cart.map(item => (
                            <div key={item.id} className="summary-item">
                                <span className="summary-item-name">
                                    {item.quantity}x {item.name}
                                </span>
                                <span className="summary-item-price">
                                    ₦{(item.price * item.quantity).toLocaleString()}
                                </span>
                            </div>
                        ))}
                    </div>

                    <div className="summary-divider"></div>

                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>₦{cartTotal.toLocaleString()}</span>
                    </div>
                    <div className="summary-row">
                        <span>Delivery Fee</span>
                        <span>₦1,500</span>
                    </div>
                    <div className="summary-row">
                        <span>Tax (7.5%)</span>
                        <span>₦{(cartTotal * 0.075).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                    </div>

                    <div className="summary-divider"></div>

                    <div className="summary-total">
                        <span>Total</span>
                        <span>₦{(cartTotal + 1500 + (cartTotal * 0.075)).toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
                    </div>

                    <button type="submit" form="checkout-form" className="btn-place-order">
                        Place Order
                    </button>

                    <p style={{ marginTop: '1rem', fontSize: '0.8rem', color: '#95a5a6', textAlign: 'center' }}>
                        <Lock size={14} style={{ display: 'inline', marginRight: '0.25rem' }} />Secure Checkout powered by CropConnect
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
