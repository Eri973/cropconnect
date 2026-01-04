import React, { useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { CheckCircle, Package, Truck, Home, ArrowRight, Download } from 'lucide-react';
import './OrderSuccess.css';

const OrderSuccess = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { order } = location.state || {};

    useEffect(() => {
        if (!order) {
            navigate('/marketplace');
        }
        window.scrollTo(0, 0);
    }, [order, navigate]);

    if (!order) return null;

    return (
        <div className="order-success-container">
            <div className="success-card">
                <div className="success-header">
                    <div className="check-icon">
                        <CheckCircle size={60} color="#2d6a4f" />
                    </div>
                    <h1>Order Placed Successfully!</h1>
                    <p className="order-id-display">Order ID: <span>{order.id}</span></p>
                    <p className="success-subtitle">Thank you for your purchase. We've received your order and are currently processing it.</p>
                </div>

                <div className="order-tracking-preview">
                    <div className="tracking-steps">
                        <div className="tracking-step active">
                            <div className="step-point"></div>
                            <span className="step-label">Confirmed</span>
                        </div>
                        <div className="tracking-step">
                            <div className="step-point"></div>
                            <span className="step-label">Processing</span>
                        </div>
                        <div className="tracking-step">
                            <div className="step-point"></div>
                            <span className="step-label">In Transit</span>
                        </div>
                        <div className="tracking-step">
                            <div className="step-point"></div>
                            <span className="step-label">Delivered</span>
                        </div>
                    </div>
                </div>

                <div className="order-details-grid">
                    <div className="details-section">
                        <h3><Package size={18} /> Order Summary</h3>
                        <div className="order-items-list">
                            {order.items.map((item, index) => (
                                <div key={index} className="order-item-row">
                                    <span>{item.quantity}x {item.name}</span>
                                    <span>₦{(item.price * item.quantity).toLocaleString()}</span>
                                </div>
                            ))}
                        </div>
                        <div className="order-total-row">
                            <span>Total Amount Paid</span>
                            <span className="total-price">₦{order.total.toLocaleString()}</span>
                        </div>
                    </div>

                    <div className="details-section">
                        <h3><Truck size={18} /> Delivery Details</h3>
                        <div className="delivery-info">
                            <p><strong>Recipient:</strong> {order.customer.fullName}</p>
                            <p><strong>Address:</strong> {order.customer.address}, {order.customer.city}, {order.customer.state}</p>
                            <p><strong>Phone:</strong> {order.customer.phone}</p>
                            <p><strong>Method:</strong> {order.paymentMethod === 'card' ? 'Credit Card' : order.paymentMethod === 'cash' ? 'Cash on Delivery' : 'Bank Transfer'}</p>
                        </div>
                    </div>
                </div>

                <div className="success-actions">
                    <button className="btn-download" onClick={() => window.print()}>
                        <Download size={18} /> Download Receipt
                    </button>
                    <div className="action-links">
                        <Link to="/dashboard/buyer" className="btn-secondary">
                            <Package size={18} /> View All Orders
                        </Link>
                        <Link to="/marketplace" className="btn-primary-success">
                            Continue Shopping <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </div>

            <div className="success-footer">
                <Link to="/"><Home size={16} /> Back to Home</Link>
                <p>Need help? <Link to="/contact">Contact Support</Link></p>
            </div>
        </div>
    );
};

export default OrderSuccess;
