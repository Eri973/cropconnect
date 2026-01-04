import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import './Auth.css';

const Login = () => {
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    React.useEffect(() => {
        const token = localStorage.getItem('token');
        const userRole = localStorage.getItem('userRole');
        if (token && userRole) {
            navigate(userRole === 'farmer' ? '/dashboard/farmer' : '/dashboard/buyer');
        }
    }, [navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const trimmedPhone = phone.trim();
            const data = await api.login(trimmedPhone, password);
            console.log('Login successful:', data);

            localStorage.setItem('token', data.token);
            localStorage.setItem('userRole', data.user.role);
            localStorage.setItem('userName', data.user.name);
            localStorage.setItem('userPhone', data.user.phone);

            // For backward compatibility with some existing components
            localStorage.setItem('currentUser', JSON.stringify({
                name: data.user.name,
                phone: data.user.phone,
                role: data.user.role,
                location: data.user.location || 'Unknown'
            }));

            if (data.user.role === 'farmer') {
                localStorage.setItem('farmerId', data.user.id);
            }

            // Dispatch custom event for Navbar update
            window.dispatchEvent(new Event('userLoggedIn'));
            window.dispatchEvent(new Event('storage'));

            if (data.user.role === 'farmer') {
                navigate('/dashboard/farmer');
            } else {
                navigate('/dashboard/buyer');
            }
        } catch (err) {
            setError(err.message || 'Invalid credentials. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h2>Welcome Back</h2>
                <p>Log in to your CropConnect account</p>

                {error && <div className="error-message" style={{ color: '#e74c3c', backgroundColor: '#fdecea', padding: '0.8rem', borderRadius: '6px', marginBottom: '1.5rem', fontSize: '0.9rem', fontWeight: 500 }}>{error}</div>}

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label>Phone Number</label>
                        <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="e.g. 08012345678"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                        />
                    </div>
                    <button type="submit" className="btn-auth">Log In</button>
                </form>
                <p className="auth-footer">
                    Don't have an account? <Link to="/signup">Sign Up</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
