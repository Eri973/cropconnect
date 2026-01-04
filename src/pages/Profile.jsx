import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Info, Phone, MapPin, Mail, Camera } from 'lucide-react';
import api from '../services/api';
import './Profile.css';

const Profile = () => {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    const [user, setUser] = useState({
        name: '',
        email: '',
        phone: '',
        location: '',
        role: '',
        bio: '',
        avatar: ''
    });
    const [isEditing, setIsEditing] = useState(false);
    const [tempUser, setTempUser] = useState(null);

    useEffect(() => {
        // Load user data or fallback
        const role = localStorage.getItem('userRole') || 'buyer';
        const name = localStorage.getItem('userName') || 'User';
        const storedUser = localStorage.getItem('currentUser');

        if (storedUser) {
            setUser(JSON.parse(storedUser));
        } else {
            // Default initialization if no full profile info yet
            setUser({
                name: name,
                email: name.toLowerCase().replace(' ', '') + '@example.com',
                phone: '+234 800 000 0000',
                location: 'Lagos, Nigeria',
                role: role,
                bio: role === 'farmer' ? 'I grow the freshest organic produce!' : 'I love fresh, locally grown food.',
                avatar: role === 'farmer'
                    ? 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=200&h=200'
                    : 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?fit=crop&w=200&h=200'
            });
        }
    }, []);

    const handleEdit = () => {
        setTempUser({ ...user });
        setIsEditing(true);
    };

    const handleSave = async () => {
        try {
            // Optimistic update
            setUser(tempUser);
            setIsEditing(false);
            localStorage.setItem('currentUser', JSON.stringify(tempUser));
            localStorage.setItem('userName', tempUser.name);
            window.dispatchEvent(new Event('storage'));

            // Backend update
            if (user.id) {
                await api.updateProfile(user.id, tempUser);
            } else {
                // If we don't have an ID (legacy local storage only), we might fail but let's try finding one or warn
                console.warn('No user ID found, only local update performed');
            }

            alert('Profile Updated Successfully!');
        } catch (error) {
            console.error('Failed to update profile on server:', error);
            alert('Updated locally, but server sync failed.');
        }
    };

    const handleCancel = () => {
        setTempUser(null);
        setIsEditing(false);
    };

    const handleChange = (field, value) => {
        setTempUser({ ...tempUser, [field]: value });
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (isEditing) {
                    setTempUser({ ...tempUser, avatar: reader.result });
                } else {
                    const updatedUser = { ...user, avatar: reader.result };
                    setUser(updatedUser);
                    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const triggerFileInput = () => {
        fileInputRef.current?.click();
    };

    // Generic Profile Item Component
    const ProfileItem = ({ icon: Icon, label, field, value }) => (
        <div className="profile-item">
            <div className="profile-icon">
                <Icon size={20} />
            </div>
            <div className="profile-info">
                <span className="profile-label">{label}</span>
                {isEditing ? (
                    <input
                        type="text"
                        className="profile-value-input"
                        value={tempUser[field]}
                        onChange={(e) => handleChange(field, e.target.value)}
                    />
                ) : (
                    <div className="profile-value">{value}</div>
                )}
            </div>
        </div>
    );

    return (
        <div className="dashboard-container">
            <div className="profile-header">
                <div className="profile-avatar-wrapper">
                    <img
                        src={isEditing ? tempUser.avatar : user.avatar}
                        alt="Profile"
                        className="profile-avatar"
                    />
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleImageUpload}
                        accept="image/*"
                        style={{ display: 'none' }}
                    />
                    <button className="avatar-edit-btn" onClick={triggerFileInput}>
                        <Camera size={20} />
                    </button>
                </div>
                <div className="profile-name-display">
                    <h2>{isEditing ? tempUser.name : user.name}</h2>
                    <span className="profile-role-badge">{user.role === 'farmer' ? 'Farmer Account' : 'Buyer Account'}</span>
                </div>
            </div>

            <div className="profile-content">
                <div className="profile-container">
                    <div className="profile-card">
                        <ProfileItem
                            icon={User}
                            label="Name"
                            field="name"
                            value={user.name}
                        />
                        <ProfileItem
                            icon={Info}
                            label="About"
                            field="bio"
                            value={user.bio}
                        />
                        <ProfileItem
                            icon={Phone}
                            label="Phone"
                            field="phone"
                            value={user.phone}
                        />
                        <ProfileItem
                            icon={MapPin}
                            label="Location"
                            field="location"
                            value={user.location}
                        />
                        <div className="profile-item">
                            <div className="profile-icon">
                                <Mail size={20} />
                            </div>
                            <div className="profile-info">
                                <span className="profile-label">Email</span>
                                <div className="profile-value">{user.email}</div>
                            </div>
                        </div>
                    </div>

                    {isEditing ? (
                        <div className="profile-actions">
                            <button className="btn-cancel" onClick={handleCancel}>Cancel</button>
                            <button className="btn-save" onClick={handleSave}>Save Changes</button>
                        </div>
                    ) : (
                        <div className="profile-actions" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <button className="btn-save" style={{ width: '100%' }} onClick={handleEdit}>Edit Profile</button>
                            <button
                                className="btn-ghost"
                                style={{
                                    width: '100%',
                                    padding: '0.8rem',
                                    border: '1px solid #2d6a4f',
                                    color: '#2d6a4f',
                                    fontWeight: '600'
                                }}
                                onClick={() => navigate(user.role === 'farmer' ? '/dashboard/farmer' : '/dashboard/buyer')}
                            >
                                Go to {user.role === 'farmer' ? 'Farmer' : 'Buyer'} Dashboard
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;
