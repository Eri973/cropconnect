import React, { useState } from 'react';
import { Shield, ChevronRight, Lock, CreditCard, Landmark, Smartphone } from 'lucide-react';
import './PaymentModal.css';

const PaymentModal = ({ amount, onConfirm, onCancel }) => {
    const [status, setStatus] = useState('idle'); // idle, processing, otp, success
    const [method, setMethod] = useState('card'); // card, transfer, ussd
    const [otp, setOtp] = useState('');

    const handlePay = () => {
        setStatus('processing');
        // Mock processing time
        setTimeout(() => {
            if (method === 'card') {
                setStatus('otp');
            } else {
                setStatus('success');
                setTimeout(() => onConfirm(), 2000);
            }
        }, 2500);
    };

    const handleOtpSubmit = (e) => {
        e.preventDefault();
        setStatus('processing');
        setTimeout(() => {
            setStatus('success');
            setTimeout(() => onConfirm(), 2000);
        }, 2000);
    };

    return (
        <div className="paystack-overlay">
            <div className="paystack-modal">
                <div className="paystack-sidebar">
                    <div className="merchant-info">
                        <div className="merchant-logo">C</div>
                        <div className="merchant-details">
                            <span className="merchant-name">CropConnect</span>
                            <span className="merchant-amount">₦{amount.toLocaleString()}</span>
                        </div>
                    </div>

                    <ul className="payment-methods">
                        <li className={method === 'card' ? 'active' : ''} onClick={() => setMethod('card')}>
                            <CreditCard size={18} /> Card
                        </li>
                        <li className={method === 'transfer' ? 'active' : ''} onClick={() => setMethod('transfer')}>
                            <Landmark size={18} /> Transfer
                        </li>
                    </ul>

                    <div className="sidebar-footer">
                        <button className="cancel-pay" onClick={onCancel}>Cancel Payment</button>
                    </div>
                </div>

                <div className="paystack-main">
                    {status === 'idle' && method === 'card' && (
                        <div className="payment-view card-view">
                            <div className="view-header">
                                <h3>Enter your card details</h3>
                                <p>Provide your card number, expiry date and CVV</p>
                            </div>

                            <form className="paystack-form">
                                <div className="form-group">
                                    <label>CARD NUMBER</label>
                                    <div className="input-with-icon">
                                        <input type="text" placeholder="0000 0000 0000 0000" defaultValue="4242 4242 4242 4242" />
                                        <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/2560px-Visa_Inc._logo.svg.png" alt="visa" className="card-type-icon" />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>EXPIRY DATE</label>
                                        <input type="text" placeholder="MM / YY" defaultValue="12 / 26" />
                                    </div>
                                    <div className="form-group">
                                        <label>CVV</label>
                                        <input type="password" placeholder="123" defaultValue="123" />
                                    </div>
                                </div>

                                <button type="button" className="paystack-btn" onClick={handlePay}>
                                    Pay ₦{amount.toLocaleString()} <Shield size={16} />
                                </button>
                            </form>

                            <div className="secured-by">
                                <Lock size={12} /> Secured by <strong>Paystack</strong>
                            </div>
                        </div>
                    )}

                    {status === 'idle' && method === 'transfer' && (
                        <div className="payment-view transfer-view">
                            <div className="view-header">
                                <h3>Pay via Transfer</h3>
                                <p>Transfer <strong>₦{amount.toLocaleString()}</strong> to the account below</p>
                            </div>

                            <div className="transfer-details" style={{ background: '#f8f9fa', padding: '1.5rem', borderRadius: '8px', textAlign: 'center', marginBottom: '1.5rem', border: '1px dashed #ced4da' }}>
                                <div style={{ fontSize: '0.9rem', color: '#6c757d', marginBottom: '0.5rem' }}>Bank Name</div>
                                <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#343a40', marginBottom: '1rem' }}>WEMA BANK</div>

                                <div style={{ fontSize: '0.9rem', color: '#6c757d', marginBottom: '0.5rem' }}>Account Number</div>
                                <div style={{ fontSize: '2rem', fontWeight: '800', color: '#011b33', letterSpacing: '2px', marginBottom: '0.5rem' }}>8493021849</div>

                                <div style={{ fontSize: '0.8rem', color: '#adb5bd' }}>Expires in 30:00 minutes</div>
                            </div>

                            <button type="button" className="paystack-btn" onClick={handlePay}>
                                I've sent the money
                            </button>

                            <div className="secured-by" style={{ marginTop: '2rem' }}>
                                <Lock size={12} /> Secured by <strong>Paystack</strong>
                            </div>
                        </div>
                    )}

                    {status === 'processing' && (
                        <div className="payment-view status-view">
                            <div className="paystack-loader"></div>
                            <p>Authorizing transaction...</p>
                            <span className="sub-text">Please do not refresh this page</span>
                        </div>
                    )}

                    {status === 'otp' && (
                        <div className="payment-view otp-view">
                            <div className="view-header">
                                <h3>Authorize Transaction</h3>
                                <p>Please enter the OTP sent to your phone number +234 **** **78</p>
                            </div>

                            <form className="paystack-form" onSubmit={handleOtpSubmit}>
                                <div className="form-group">
                                    <label>ONE-TIME PASSWORD</label>
                                    <input
                                        type="text"
                                        placeholder="123456"
                                        className="otp-input"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        required
                                    />
                                </div>
                                <button type="submit" className="paystack-btn">Authorize</button>
                            </form>
                            <p className="resend-text">Didn't get the code? <span className="link">Resend OTP</span></p>
                        </div>
                    )}

                    {status === 'success' && (
                        <div className="payment-view status-view success">
                            <div className="success-icon">✓</div>
                            <h3>Payment Successful</h3>
                            <p>You have successfully paid ₦{amount.toLocaleString()}</p>
                            <p className="sub-text">Redirecting you back to CropConnect...</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PaymentModal;
