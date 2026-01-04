import React, { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, X, Minus, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './CartDrawer.css';

const CartDrawer = () => {
    const { isCartOpen, setIsCartOpen, cart, updateQuantity, removeFromCart, cartTotal } = useCart();
    const drawerRef = useRef(null);
    const navigate = useNavigate();

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (drawerRef.current && !drawerRef.current.contains(event.target)) {
                setIsCartOpen(false);
            }
        };

        if (isCartOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isCartOpen, setIsCartOpen]);

    if (!isCartOpen) return null;

    const handleCheckout = () => {
        setIsCartOpen(false);
        navigate('/checkout');
    };

    return (
        <div className="cart-drawer-overlay">
            <div className="cart-drawer" ref={drawerRef}>
                <div className="cart-header">
                    <h2><ShoppingCart size={20} style={{ display: 'inline', marginRight: '0.5rem' }} />Your Cart ({cart.length})</h2>
                    <button className="close-cart-btn" onClick={() => setIsCartOpen(false)}><X size={20} /></button>
                </div>

                <div className="cart-items">
                    {cart.length === 0 ? (
                        <div className="empty-cart">
                            <span className="empty-cart-icon">🧺</span>
                            <p>Your cart is empty.</p>
                            <button
                                className="btn-primary-small"
                                style={{ marginTop: '1rem' }}
                                onClick={() => setIsCartOpen(false)}
                            >
                                Start Shopping
                            </button>
                        </div>
                    ) : (
                        cart.map(item => (
                            <div key={item.id} className="cart-item">
                                <img src={item.image} alt={item.name} className="cart-item-image" />
                                <div className="cart-item-details">
                                    <h4>{item.name}</h4>
                                    <div className="cart-item-price">₦{item.price.toLocaleString()} / {item.unit}</div>
                                    <div className="cart-item-controls">
                                        <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                                        <span className="qty-display">{item.quantity}</span>
                                        <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                        <button className="remove-item-btn" onClick={() => removeFromCart(item.id)}>Remove</button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {cart.length > 0 && (
                    <div className="cart-footer">
                        <div className="cart-total">
                            <span>Total:</span>
                            <span>₦{cartTotal.toLocaleString()}</span>
                        </div>
                        <button className="checkout-btn" onClick={handleCheckout}>Checkout Now</button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CartDrawer;
