import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ShoppingCart, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import logo from '../assets/LG.png';
import './Navbar.css';

const Navbar = ({ isTransparent }) => {
    const [userName, setUserName] = useState(null);
    const { setIsCartOpen, cartCount, unreadMessagesCount } = useCart();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const checkUser = () => {
            const user = localStorage.getItem('userName');
            setUserName(user);
        };
        checkUser();
        const handleLoginEvent = () => checkUser();
        window.addEventListener('userLoggedIn', handleLoginEvent);
        return () => window.removeEventListener('userLoggedIn', handleLoginEvent);
    }, [location]);

    const handleLogout = () => {
        localStorage.removeItem('userName');
        localStorage.removeItem('userRole');
        localStorage.removeItem('currentUser');
        localStorage.removeItem('farmProfile');
        localStorage.removeItem('userPhone');
        localStorage.removeItem('farmerId');
        setUserName(null);
        navigate('/');
    };

    return (
        <nav className={`navbar ${isTransparent ? 'navbar-transparent' : ''}`} style={isTransparent ? {
            background: 'transparent',
            boxShadow: 'none',
            position: 'absolute',
            top: 0,
            width: '100%',
            zIndex: 10,
            color: 'white'
        } : {}}>
            <div className="navbar-logo">
                <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
                    <img src={logo} alt="CropConnect Logo" className="logo-image" />
                    <span className="logo-text">CropConnect</span>
                </Link>
            </div>
            <ul className="navbar-links">
                <li><Link to="/marketplace">Marketplace</Link></li>
                <li><Link to="/about">About Us</Link></li>
            </ul>
            <div className="navbar-actions">
                <button
                    className="nav-action-btn"
                    onClick={() => navigate(localStorage.getItem('userRole') === 'farmer' ? '/dashboard/farmer' : '/dashboard/buyer')}
                    style={{ position: 'relative', marginRight: '1rem', background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}
                    title="Messages"
                >
                    <MessageCircle size={20} />
                    {unreadMessagesCount > 0 && (
                        <span className="notification-badge">{unreadMessagesCount}</span>
                    )}
                </button>
                <button
                    className="nav-action-btn"
                    onClick={() => setIsCartOpen(true)}
                    style={{ position: 'relative', marginRight: '1rem', background: 'none', border: 'none', color: 'inherit', cursor: 'pointer' }}
                >
                    <ShoppingCart size={20} />
                    {cartCount > 0 && (
                        <span className="notification-badge" style={{ background: '#2d6a4f' }}>{cartCount}</span>
                    )}
                </button>
                {userName ? (
                    <div className="user-menu" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <Link
                            to={localStorage.getItem('userRole') === 'farmer' ? '/dashboard/farmer' : '/dashboard/buyer'}
                            className="dashboard-link"
                            style={{
                                background: '#2d6a4f',
                                color: 'white',
                                padding: '0.5rem 1rem',
                                borderRadius: '8px',
                                textDecoration: 'none',
                                fontSize: '0.9rem',
                                fontWeight: '600'
                            }}
                        >
                            Dashboard
                        </Link>
                        <span className="welcome-text" style={{ fontWeight: 600, color: isTransparent ? 'white' : '#2c3e50' }}>
                            Hi, <Link to="/profile" style={{ color: isTransparent ? 'white' : '#2c3e50', textDecoration: 'underline' }}>{userName}</Link>
                        </span>
                        <button
                            onClick={handleLogout}
                            className="btn-ghost"
                            style={{ fontSize: '0.9rem', color: '#e74c3c' }}
                        >
                            Logout
                        </button>
                    </div>
                ) : (
                    <>
                        <Link to="/login" className="btn-ghost" style={{ textDecoration: 'none', display: 'inline-block' }}>Log In</Link>
                        <Link to="/signup" className="btn-primary" style={{ textDecoration: 'none', display: 'inline-block' }}>Sign Up</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
