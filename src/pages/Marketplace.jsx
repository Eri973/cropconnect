import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, MapPin, Globe, Heart, Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';
import FarmerMap from '../components/FarmerMap';
import './Marketplace.css';

const Marketplace = () => {
    const navigate = useNavigate();
    const { allProducts, farmers, savedFarmers, toggleSavedFarmer, isLoading } = useCart();
    const [filter, setFilter] = useState('All');
    const [searchTerm, setSearchTerm] = useState('');
    const [farmerSearchTerm, setFarmerSearchTerm] = useState('');
    const [selectedFarmerId, setSelectedFarmerId] = useState(null);
    const [sortBy, setSortBy] = useState('default');
    const [userLocation, setUserLocation] = useState(localStorage.getItem('userLocation') || '');
    const [showAllLocations, setShowAllLocations] = useState(false);
    const [priceRange, setPriceRange] = useState([0, 100000]);
    const [locationFilter, setLocationFilter] = useState('all');

    if (isLoading) {
        return (
            <div className="marketplace" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                <div className="loader">Loading fresh produce...</div>
            </div>
        );
    }

    const categories = ['All', 'Food Crops', 'Vegetables', 'Fruits', 'Cash Crops', 'Spices & Others', 'Livestock'];

    const getFarmer = (farmerId) => farmers.find(f => f.id === farmerId);
    const selectedFarmer = selectedFarmerId ? getFarmer(selectedFarmerId) : null;

    // Get unique locations from farmers
    const uniqueLocations = [...new Set(farmers.map(f => f.location.split(',')[0].trim()))];

    // Complex filtering: Category + Search + Sort + Selected Farmer + Price Range + Location
    let filteredProducts = allProducts.filter(p => {
        const matchesCategory = filter === 'All' || p.category === filter;
        const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesFarmer = !selectedFarmerId || p.farmerId === selectedFarmerId;
        const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];

        // Location filter
        let matchesLocation = true;
        if (locationFilter !== 'all') {
            const farmer = getFarmer(p.farmerId);
            matchesLocation = farmer && farmer.location.toLowerCase().includes(locationFilter.toLowerCase());
        }

        return matchesCategory && matchesSearch && matchesFarmer && matchesPrice && matchesLocation;
    });

    // Apply Sorting
    if (sortBy === 'price-low') {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name') {
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    }
    // Filter farmers based on user location and search term
    const displayedFarmers = farmers.filter(farmer => {
        // Location filter
        const matchesLocation = !userLocation || showAllLocations ||
            farmer.location.toLowerCase().includes(userLocation.toLowerCase()) ||
            userLocation.toLowerCase().includes(farmer.location.split(',')[0].toLowerCase());

        // Search filter (name or location)
        const matchesSearch = !farmerSearchTerm ||
            farmer.name.toLowerCase().includes(farmerSearchTerm.toLowerCase()) ||
            farmer.location.toLowerCase().includes(farmerSearchTerm.toLowerCase());

        return matchesLocation && matchesSearch;
    });

    return (
        <div className="marketplace" id="marketplace">
            <div className="marketplace-header">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', marginBottom: '1rem' }}>
                    <h2>Our Marketplace</h2>
                    <button
                        className="btn-ghost"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.5rem',
                            color: '#2d6a4f',
                            background: '#e9f5ee',
                            padding: '0.6rem 1.2rem',
                            borderRadius: '30px',
                            fontWeight: '600',
                            border: '1px solid #2d6a4f'
                        }}
                        onClick={() => document.getElementById('map-section').scrollIntoView({ behavior: 'smooth' })}
                    >
                        <MapPin size={18} /> Map Discovery
                    </button>
                </div>

                <div className="marketplace-controls">
                    <div className="search-bar">
                        <input
                            type="text"
                            placeholder="Search fresh produce (e.g. Yam, Carrot)..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="sort-dropdown">
                        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                            <option value="default">Sort By: Recommended</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="name">Product Name (A-Z)</option>
                        </select>
                    </div>
                </div>

                {/* Advanced Filters */}
                <div className="advanced-filters animate-fade-in" style={{
                    display: 'flex',
                    gap: '1.5rem',
                    padding: '1.5rem',
                    background: 'white',
                    borderRadius: '12px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                    marginTop: '1rem',
                    flexWrap: 'wrap'
                }}>
                    {/* Location Filter */}
                    <div style={{ flex: '1', minWidth: '200px' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#1b4332', fontSize: '0.9rem' }}>
                            Filter by Location
                        </label>
                        <select
                            value={locationFilter}
                            onChange={(e) => setLocationFilter(e.target.value)}
                            style={{
                                width: '100%',
                                padding: '0.75rem',
                                border: '2px solid #e0e0e0',
                                borderRadius: '8px',
                                fontSize: '0.9rem',
                                cursor: 'pointer',
                                transition: 'border-color 0.2s'
                            }}
                            onFocus={(e) => e.target.style.borderColor = '#2d6a4f'}
                            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                        >
                            <option value="all">All Locations</option>
                            {uniqueLocations.map(loc => (
                                <option key={loc} value={loc}>{loc}</option>
                            ))}
                        </select>
                    </div>

                    {/* Price Range Filter */}
                    <div style={{ flex: '1', minWidth: '250px' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#1b4332', fontSize: '0.9rem' }}>
                            Price Range: ₦{priceRange[0].toLocaleString()} - ₦{priceRange[1].toLocaleString()}
                        </label>
                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                            <input
                                type="range"
                                min="0"
                                max="100000"
                                step="1000"
                                value={priceRange[1]}
                                onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                                style={{
                                    flex: 1,
                                    accentColor: '#2d6a4f',
                                    cursor: 'pointer'
                                }}
                            />
                            <button
                                onClick={() => setPriceRange([0, 100000])}
                                style={{
                                    padding: '0.5rem 1rem',
                                    background: '#f0f0f0',
                                    border: 'none',
                                    borderRadius: '6px',
                                    fontSize: '0.8rem',
                                    cursor: 'pointer',
                                    transition: 'background 0.2s'
                                }}
                                onMouseEnter={(e) => e.target.style.background = '#e0e0e0'}
                                onMouseLeave={(e) => e.target.style.background = '#f0f0f0'}
                            >
                                Reset
                            </button>
                        </div>
                    </div>

                    {/* Active Filters Count */}
                    <div style={{ flex: '0 0 auto', display: 'flex', alignItems: 'flex-end' }}>
                        <div style={{
                            padding: '0.75rem 1.25rem',
                            background: filteredProducts.length > 0 ? '#e9f5ee' : '#fff3cd',
                            borderRadius: '8px',
                            fontSize: '0.9rem',
                            fontWeight: '600',
                            color: filteredProducts.length > 0 ? '#2d6a4f' : '#856404'
                        }}>
                            {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'} Found
                        </div>
                    </div>
                </div>

                <div className="filter-tabs">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`filter-tab ${filter === cat ? 'active' : ''}`}
                            onClick={() => setFilter(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="marketplace-content">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', flex: 1 }}>
                    {selectedFarmer && (
                        <div className="farmer-filter-indicator" style={{
                            background: '#e9f5ee',
                            padding: '1rem',
                            borderRadius: '12px',
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            border: '1px solid #2d6a4f'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                <img src={selectedFarmer.image} alt="" style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
                                <div>
                                    <h3 style={{ margin: 0, fontSize: '1rem', color: '#1b4332' }}>Showing results from {selectedFarmer.name}</h3>
                                    <p style={{ margin: 0, fontSize: '0.8rem', color: '#666' }}>{selectedFarmer.location}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setSelectedFarmerId(null)}
                                className="btn-ghost"
                                style={{ color: '#e74c3c', fontWeight: '600' }}
                            >
                                Clear Filter
                            </button>
                        </div>
                    )}

                    {filteredProducts.length > 0 ? (
                        <div className="product-grid">
                            {filteredProducts.map(product => {
                                const farmer = getFarmer(product.farmerId);
                                return (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        farmer={farmer}
                                    />
                                );
                            })}
                        </div>
                    ) : (
                        <div className="empty-state" style={{ textAlign: 'center', padding: '4rem 2rem' }}>
                            <h3 style={{ color: '#1b4332', marginBottom: '0.5rem' }}>No products found</h3>
                            <p style={{ color: '#666', marginBottom: '1.5rem' }}>Try adjusting your search or filters.</p>
                            {(searchTerm || filter !== 'All' || selectedFarmerId || locationFilter !== 'all' || priceRange[1] < 100000) && (
                                <button
                                    className="btn-primary"
                                    onClick={() => {
                                        setSearchTerm('');
                                        setFilter('All');
                                        setSelectedFarmerId(null);
                                        setLocationFilter('all');
                                        setPriceRange([0, 100000]);
                                        setSortBy('default');
                                    }}
                                    style={{ marginTop: '1rem' }}
                                >
                                    Clear all filters
                                </button>
                            )}
                        </div>
                    )}

                    <div id="map-section" style={{ marginTop: '2rem' }}>
                        <FarmerMap onFarmerSelect={(id) => {
                            setSelectedFarmerId(id);
                            document.querySelector('.marketplace-header').scrollIntoView({ behavior: 'smooth' });
                        }} />
                    </div>
                </div>

                <aside className="sellers-sidebar">
                    <div className="location-filter-header">
                        <h3><Users size={18} style={{ display: 'inline', marginRight: '0.5rem' }} />Sellers {(!userLocation || showAllLocations) ? '' : 'Near You'}</h3>
                        <label className="toggle-container" title="Show sellers from all locations">
                            <span>Show All</span>
                            <div className="toggle-switch">
                                <input
                                    type="checkbox"
                                    checked={showAllLocations}
                                    onChange={(e) => setShowAllLocations(e.target.checked)}
                                />
                                <span className="slider"></span>
                            </div>
                        </label>
                    </div>

                    {/* Farmer Search Bar */}
                    <div style={{ padding: '0 1rem 1rem 1rem' }}>
                        <div style={{ position: 'relative' }}>
                            <Search
                                size={18}
                                style={{
                                    position: 'absolute',
                                    left: '12px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: '#95a5a6'
                                }}
                            />
                            <input
                                type="text"
                                placeholder="Search farmers..."
                                value={farmerSearchTerm}
                                onChange={(e) => setFarmerSearchTerm(e.target.value)}
                                style={{
                                    width: '100%',
                                    padding: '0.6rem 0.75rem 0.6rem 2.5rem',
                                    border: '1px solid #e0e0e0',
                                    borderRadius: '8px',
                                    fontSize: '0.9rem',
                                    outline: 'none',
                                    transition: 'border-color 0.2s',
                                }}
                                onFocus={(e) => e.target.style.borderColor = '#2d6a4f'}
                                onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
                            />
                        </div>
                    </div>

                    <div className="sellers-list">
                        {displayedFarmers.length > 0 ? (
                            displayedFarmers.slice(0, 5).map(farmer => {
                                const isSaved = savedFarmers.includes(farmer.id);
                                return (
                                    <div
                                        key={farmer.id}
                                        className={`seller-card-mini ${selectedFarmerId === farmer.id ? 'selected' : ''}`}
                                        onClick={() => {
                                            setSelectedFarmerId(farmer.id);
                                            document.querySelector('.marketplace-header').scrollIntoView({ behavior: 'smooth' });
                                        }}
                                        style={{
                                            cursor: 'pointer',
                                            border: selectedFarmerId === farmer.id ? '2px solid #2d6a4f' : '1px solid #eee'
                                        }}
                                    >
                                        <div style={{ position: 'relative' }}>
                                            <img src={farmer.image} alt={farmer.name} className="seller-avatar" />
                                            {/* Heart Button */}
                                            <button
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    toggleSavedFarmer(farmer.id);
                                                }}
                                                style={{
                                                    position: 'absolute',
                                                    top: '-5px',
                                                    right: '-5px',
                                                    background: isSaved ? '#ff4757' : 'white',
                                                    border: '1px solid #eee',
                                                    borderRadius: '50%',
                                                    width: '24px',
                                                    height: '24px',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    cursor: 'pointer',
                                                    fontSize: '12px',
                                                    boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
                                                }}
                                                title={isSaved ? "Unsave Farmer" : "Save Farmer"}
                                            >
                                                {isSaved ? <Heart size={14} fill="currentColor" /> : <Heart size={14} />}
                                            </button>
                                        </div>
                                        <div className="seller-info-mini">
                                            <h4>{farmer.name}</h4>
                                            <span className="location-tag">
                                                {farmer.location.toLowerCase().includes((userLocation || '').toLowerCase()) && userLocation
                                                    ? <><MapPin size={14} style={{ display: 'inline', marginRight: '0.25rem' }} />Nearby</>
                                                    : <><Globe size={14} style={{ display: 'inline', marginRight: '0.25rem' }} />{farmer.location}</>}
                                            </span>
                                            <p>{farmer.description.substring(0, 40)}...</p>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <div className="empty-state-sidebar" style={{ textAlign: 'center', color: '#666', fontSize: '0.9rem', padding: '1rem' }}>
                                {farmerSearchTerm ? (
                                    <>
                                        <p>No farmers found matching "<strong>{farmerSearchTerm}</strong>"</p>
                                        <button
                                            className="btn-ghost"
                                            style={{ fontSize: '0.8rem', textDecoration: 'underline', marginTop: '0.5rem' }}
                                            onClick={() => setFarmerSearchTerm('')}
                                        >
                                            Clear search
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <p>No farmers found in <strong>{userLocation}</strong>.</p>
                                        <button
                                            className="btn-ghost"
                                            style={{ fontSize: '0.8rem', textDecoration: 'underline' }}
                                            onClick={() => setShowAllLocations(true)}
                                        >
                                            View all sellers
                                        </button>
                                    </>
                                )}
                            </div>
                        )}
                    </div>
                </aside>
            </div>
        </div>
    );
};

export default Marketplace;
