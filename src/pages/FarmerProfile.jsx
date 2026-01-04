import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Phone, Truck, Package, Edit2, Save, X, Camera } from 'lucide-react';
import './Profile.css';

const FarmerProfile = () => {
    const navigate = useNavigate();
    const fileInputRef = useRef(null);
    const profileImageInputRef = useRef(null);
    const [isEditing, setIsEditing] = useState(false);
    const [farmProfile, setFarmProfile] = useState({
        farmName: '',
        description: '',
        location: '',
        phone: '',
        cropsGrown: [],
        canDeliver: false,
        deliveryRadius: '',
        farmImage: '',
        profileImage: ''
    });
    const [tempProfile, setTempProfile] = useState(null);

    const cropCategories = ['Vegetables', 'Food Crops', 'Fruits', 'Cash Crops', 'Spices & Others', 'Livestock'];

    useEffect(() => {
        // Check if user is a farmer
        const role = localStorage.getItem('userRole');
        if (role !== 'farmer') {
            navigate('/');
            return;
        }

        // Load farm profile or create default
        const storedProfile = localStorage.getItem('farmProfile');
        const userName = localStorage.getItem('userName') || 'Farmer';

        if (storedProfile) {
            setFarmProfile(JSON.parse(storedProfile));
        } else {
            // Initialize with defaults
            setFarmProfile({
                farmName: `${userName}'s Farm`,
                description: 'We grow fresh, organic produce using sustainable farming practices.',
                location: localStorage.getItem('userLocation') || 'Nigeria',
                phone: '+234 800 000 0000',
                cropsGrown: [],
                canDeliver: false,
                deliveryRadius: '10km',
                farmImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?fit=crop&w=800&h=400',
                profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=200&h=200'
            });
        }
    }, [navigate]);

    const handleEdit = () => {
        setTempProfile({ ...farmProfile });
        setIsEditing(true);
    };

    const handleSave = () => {
        setFarmProfile(tempProfile);
        setIsEditing(false);
        localStorage.setItem('farmProfile', JSON.stringify(tempProfile));
        alert('Farm profile updated successfully!');
    };

    const handleCancel = () => {
        setTempProfile(null);
        setIsEditing(false);
    };

    const handleChange = (field, value) => {
        setTempProfile({ ...tempProfile, [field]: value });
    };

    const toggleCrop = (crop) => {
        const currentCrops = isEditing ? tempProfile.cropsGrown : farmProfile.cropsGrown;
        const updatedCrops = currentCrops.includes(crop)
            ? currentCrops.filter(c => c !== crop)
            : [...currentCrops, crop];

        if (isEditing) {
            setTempProfile({ ...tempProfile, cropsGrown: updatedCrops });
        }
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (isEditing) {
                    setTempProfile({ ...tempProfile, farmImage: reader.result });
                } else {
                    const updatedProfile = { ...farmProfile, farmImage: reader.result };
                    setFarmProfile(updatedProfile);
                    localStorage.setItem('farmProfile', JSON.stringify(updatedProfile));
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleProfileImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (isEditing) {
                    setTempProfile({ ...tempProfile, profileImage: reader.result });
                } else {
                    const updatedProfile = { ...farmProfile, profileImage: reader.result };
                    setFarmProfile(updatedProfile);
                    localStorage.setItem('farmProfile', JSON.stringify(updatedProfile));
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const triggerFileInput = () => {
        fileInputRef.current?.click();
    };

    const triggerProfileImageInput = () => {
        profileImageInputRef.current?.click();
    };

    const currentProfile = isEditing ? tempProfile : farmProfile;

    return (
        <div className="dashboard-container">

            {/* Farm Header Banner */}
            <div className="profile-header" style={{
                background: `linear-gradient(rgba(27, 67, 50, 0.85), rgba(45, 106, 79, 0.85)), url(${currentProfile.farmImage})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                minHeight: '200px',
                position: 'relative'
            }}>
                {/* Image Upload Button */}
                <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    accept="image/*"
                    style={{ display: 'none' }}
                />
                <button
                    onClick={triggerFileInput}
                    style={{
                        position: 'absolute',
                        top: '20px',
                        right: '20px',
                        background: 'rgba(255, 255, 255, 0.9)',
                        border: 'none',
                        borderRadius: '50%',
                        width: '50px',
                        height: '50px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                        transition: 'all 0.3s ease',
                        zIndex: 10
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.1)';
                        e.currentTarget.style.background = 'rgba(45, 106, 79, 0.9)';
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.9)';
                    }}
                    title="Upload farm banner image"
                >
                    <Camera size={24} color="#2d6a4f" />
                </button>

                <div className="profile-name-display">
                    {isEditing ? (
                        <input
                            type="text"
                            value={tempProfile.farmName}
                            onChange={(e) => handleChange('farmName', e.target.value)}
                            style={{
                                fontSize: '1.8rem',
                                fontWeight: 'bold',
                                background: 'rgba(255,255,255,0.2)',
                                border: '2px solid white',
                                borderRadius: '8px',
                                padding: '0.5rem 1rem',
                                color: 'white',
                                textAlign: 'center',
                                width: '100%',
                                maxWidth: '500px'
                            }}
                        />
                    ) : (
                        <h2>{currentProfile.farmName}</h2>
                    )}
                    <span className="profile-role-badge">Farm Profile</span>
                </div>
            </div>

            <div className="profile-content">
                <div className="profile-container" style={{ maxWidth: '800px' }}>

                    {/* Action Buttons */}
                    <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem', gap: '0.5rem' }}>
                        {isEditing ? (
                            <>
                                <button className="btn-cancel" onClick={handleCancel}>
                                    <X size={16} style={{ marginRight: '0.5rem' }} />Cancel
                                </button>
                                <button className="btn-save" onClick={handleSave}>
                                    <Save size={16} style={{ marginRight: '0.5rem' }} />Save Changes
                                </button>
                            </>
                        ) : (
                            <button className="btn-save" onClick={handleEdit}>
                                <Edit2 size={16} style={{ marginRight: '0.5rem' }} />Edit Farm Profile
                            </button>
                        )}
                    </div>

                    {/* Farm Information Card */}
                    <div className="profile-card">
                        <h3 style={{ marginBottom: '1rem', color: '#2d6a4f' }}>Farm Information</h3>

                        {/* Description */}
                        <div className="profile-item" style={{ flexDirection: 'column', alignItems: 'flex-start' }}>
                            <div className="profile-label" style={{ marginBottom: '0.5rem' }}>About Our Farm</div>
                            {isEditing ? (
                                <textarea
                                    value={tempProfile.description}
                                    onChange={(e) => handleChange('description', e.target.value)}
                                    rows={4}
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        border: '1px solid #ddd',
                                        borderRadius: '8px',
                                        fontSize: '1rem',
                                        fontFamily: 'inherit',
                                        resize: 'vertical'
                                    }}
                                />
                            ) : (
                                <div className="profile-value">{currentProfile.description}</div>
                            )}
                        </div>

                        {/* Location */}
                        <div className="profile-item">
                            <div className="profile-icon"><MapPin size={20} /></div>
                            <div className="profile-info">
                                <span className="profile-label">Farm Location</span>
                                {isEditing ? (
                                    <input
                                        type="text"
                                        className="profile-value-input"
                                        value={tempProfile.location}
                                        onChange={(e) => handleChange('location', e.target.value)}
                                        placeholder="e.g., Ibadan, Oyo State"
                                    />
                                ) : (
                                    <div className="profile-value">{currentProfile.location}</div>
                                )}
                            </div>
                        </div>

                        {/* Phone */}
                        <div className="profile-item">
                            <div className="profile-icon"><Phone size={20} /></div>
                            <div className="profile-info">
                                <span className="profile-label">Contact Number</span>
                                {isEditing ? (
                                    <input
                                        type="tel"
                                        className="profile-value-input"
                                        value={tempProfile.phone}
                                        onChange={(e) => handleChange('phone', e.target.value)}
                                        placeholder="+234 800 000 0000"
                                    />
                                ) : (
                                    <div className="profile-value">{currentProfile.phone}</div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Crops Grown */}
                    <div className="profile-card">
                        <h3 style={{ marginBottom: '1rem', color: '#2d6a4f' }}>
                            <Package size={20} style={{ display: 'inline', marginRight: '0.5rem' }} />
                            Crops We Grow
                        </h3>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                            {cropCategories.map(crop => {
                                const isSelected = currentProfile.cropsGrown.includes(crop);
                                return (
                                    <button
                                        key={crop}
                                        type="button"
                                        onClick={() => isEditing && toggleCrop(crop)}
                                        disabled={!isEditing}
                                        style={{
                                            padding: '0.5rem 1rem',
                                            borderRadius: '20px',
                                            border: isSelected ? '2px solid #2d6a4f' : '2px solid #ddd',
                                            background: isSelected ? '#2d6a4f' : 'white',
                                            color: isSelected ? 'white' : '#666',
                                            cursor: isEditing ? 'pointer' : 'default',
                                            fontWeight: isSelected ? '600' : '400',
                                            transition: 'all 0.2s'
                                        }}
                                    >
                                        {crop}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Delivery Information */}
                    <div className="profile-card">
                        <h3 style={{ marginBottom: '1rem', color: '#2d6a4f' }}>
                            <Truck size={20} style={{ display: 'inline', marginRight: '0.5rem' }} />
                            Delivery Options
                        </h3>

                        <div className="profile-item">
                            <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: isEditing ? 'pointer' : 'default' }}>
                                <input
                                    type="checkbox"
                                    checked={currentProfile.canDeliver}
                                    onChange={(e) => isEditing && handleChange('canDeliver', e.target.checked)}
                                    disabled={!isEditing}
                                    style={{ width: '20px', height: '20px', cursor: isEditing ? 'pointer' : 'default' }}
                                />
                                <span style={{ fontSize: '1rem' }}>We offer delivery services</span>
                            </label>
                        </div>

                        {currentProfile.canDeliver && (
                            <div className="profile-item" style={{ marginTop: '1rem' }}>
                                <div className="profile-info">
                                    <span className="profile-label">Delivery Radius</span>
                                    {isEditing ? (
                                        <input
                                            type="text"
                                            className="profile-value-input"
                                            value={tempProfile.deliveryRadius}
                                            onChange={(e) => handleChange('deliveryRadius', e.target.value)}
                                            placeholder="e.g., 20km"
                                        />
                                    ) : (
                                        <div className="profile-value">{currentProfile.deliveryRadius}</div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Back to Dashboard */}
                    <div style={{ textAlign: 'center', marginTop: '2rem' }}>
                        <button
                            className="btn-cancel"
                            onClick={() => navigate('/dashboard/farmer')}
                            style={{ width: 'auto' }}
                        >
                            ← Back to Dashboard
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FarmerProfile;
