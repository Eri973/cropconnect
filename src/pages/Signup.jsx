import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, Truck } from 'lucide-react';
import api from '../services/api';
import './Auth.css';

// Extract unique categories for crops selection
const CROP_CATEGORIES = ['Vegetables', 'Food Crops', 'Fruits', 'Cash Crops', 'Spices & Others', 'Livestock'];

const Signup = () => {
    const [step, setStep] = useState(1);
    const [role, setRole] = useState(null); // 'buyer' or 'farmer'
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Common fields
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');

    // Buyer specific
    const [buyerLocation, setBuyerLocation] = useState('');
    const [buyerType, setBuyerType] = useState('Individual'); // Individual, Retailer, Restaurant, Wholesaler

    // Farmer specific
    const [farmLocation, setFarmLocation] = useState('');
    const [selectedCrops, setSelectedCrops] = useState([]);
    const [canDeliver, setCanDeliver] = useState(false);

    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        const userRole = localStorage.getItem('userRole');
        if (token && userRole) {
            navigate(userRole === 'farmer' ? '/dashboard/farmer' : '/dashboard/buyer');
        }
    }, [navigate]);

    const handleRoleSelect = (selectedRole) => {
        setRole(selectedRole);
        setStep(2);
    };

    const handleCropToggle = (category) => {
        if (selectedCrops.includes(category)) {
            setSelectedCrops(selectedCrops.filter(c => c !== category));
        } else {
            setSelectedCrops([...selectedCrops, category]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const signupData = {
                role,
                name,
                phone,
                password,
                details: role === 'buyer' ? {
                    location: buyerLocation,
                    buyerType
                } : {
                    location: farmLocation,
                    crops: selectedCrops,
                    canDeliver
                }
            };

            const data = await api.signup(signupData);
            console.log('Signup successful:', data);

            localStorage.setItem('token', data.token);
            localStorage.setItem('userRole', data.user.role);
            localStorage.setItem('userName', data.user.name);
            localStorage.setItem('userPhone', data.user.phone);

            // Backward compatibility
            localStorage.setItem('currentUser', JSON.stringify({
                name: data.user.name,
                phone: data.user.phone,
                role: data.user.role,
                location: role === 'buyer' ? buyerLocation : farmLocation
            }));

            if (data.user.role === 'farmer') {
                localStorage.setItem('farmerId', data.user.id);
            }

            // Dispatch custom events for Navbar update
            window.dispatchEvent(new Event('userLoggedIn'));
            window.dispatchEvent(new Event('storage'));

            // Redirect based on role
            if (data.user.role === 'farmer') {
                navigate('/dashboard/farmer');
            } else {
                navigate('/dashboard/buyer');
            }
        } catch (err) {
            console.error('Signup error:', err);
            setError(err.message || 'An error occurred during signup. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    // Step 1: Role Selection
    if (step === 1) {
        return (
            <div className="auth-container">
                <div className="auth-card role-selection-card">
                    <h2>Join CropConnect</h2>
                    <p>How do you want to use the platform?</p>

                    <div className="role-options">
                        <button
                            className="role-card"
                            onClick={() => handleRoleSelect('buyer')}
                        >
                            <span className="role-icon"><ShoppingBag size={24} /></span>
                            <h3>I want to Buy</h3>
                            <p>Find fresh crops from local farmers</p>
                        </button>

                        <button
                            className="role-card"
                            onClick={() => handleRoleSelect('farmer')}
                        >
                            <span className="role-icon"><User size={24} /></span>
                            <h3>I want to Sell</h3>
                            <p>List your produce and reach more customers</p>
                        </button>
                    </div>

                    <p className="auth-footer">
                        Already have an account? <Link to="/login">Log In</Link>
                    </p>
                </div>
            </div>
        );
    }

    // Step 2: Details Form
    return (
        <div className="auth-container">
            <div className="auth-card">
                <button className="back-btn" onClick={() => setStep(1)}>← Back</button>
                <h2>{role === 'buyer' ? 'Buyer Registration' : 'Farmer Registration'}</h2>
                <p>Please fill in your details</p>

                {error && <div className="error-message" style={{ color: '#e74c3c', backgroundColor: '#fdecea', padding: '0.8rem', borderRadius: '6px', marginBottom: '1.5rem', fontSize: '0.9rem', fontWeight: 500 }}>{error}</div>}

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label>Full Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your full name"
                            required
                        />
                    </div>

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

                    {role === 'buyer' && (
                        <>
                            <div className="form-group">
                                <label>Location (State, City)</label>
                                <input
                                    type="text"
                                    value={buyerLocation}
                                    onChange={(e) => setBuyerLocation(e.target.value)}
                                    placeholder="e.g. Lagos, Ikeja"
                                    required
                                />
                            </div>
                            <div className="form-group">
                                <label>Buyer Type</label>
                                <select
                                    value={buyerType}
                                    onChange={(e) => setBuyerType(e.target.value)}
                                >
                                    <option value="Individual">Individual</option>
                                    <option value="Retailer">Retailer</option>
                                    <option value="Restaurant">Restaurant</option>
                                    <option value="Wholesaler">Wholesaler</option>
                                    <option value="Exporter">Exporter</option>
                                </select>
                            </div>
                        </>
                    )}

                    {role === 'farmer' && (
                        <>
                            <div className="form-group">
                                <label>Farm Location (State, LGA)</label>
                                <input
                                    type="text"
                                    value={farmLocation}
                                    onChange={(e) => setFarmLocation(e.target.value)}
                                    placeholder="e.g. Oyo, Ibadan North"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label>Crops Grown</label>
                                <div className="tags-input">
                                    {CROP_CATEGORIES.map(cat => (
                                        <button
                                            key={cat}
                                            type="button"
                                            className={`tag-btn ${selectedCrops.includes(cat) ? 'active' : ''}`}
                                            onClick={() => handleCropToggle(cat)}
                                        >
                                            {cat}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="form-group checkbox-group">
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={canDeliver}
                                        onChange={(e) => setCanDeliver(e.target.checked)}
                                    />
                                    <Truck size={16} style={{ display: 'inline', marginRight: '0.25rem' }} />I can deliver to buyers
                                </label>
                            </div>
                        </>
                    )}

                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Create a password"
                            required
                        />
                    </div>

                    <button type="submit" className="btn-auth">
                        {role === 'buyer' ? 'Join as Buyer' : 'Join as Farmer'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Signup;
