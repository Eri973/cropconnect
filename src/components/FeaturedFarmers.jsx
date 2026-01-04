import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import './FeaturedFarmers.css';

const FeaturedFarmers = () => {
    const navigate = useNavigate();
    const { farmers } = useCart();
    // Take first 3 farmers as featured
    const featured = (farmers || []).slice(0, 3);

    return (
        <section className="featured-section" id="farmers">
            <div className="container">
                <div className="section-title">
                    <h2>Trusted Local Farmers</h2>
                    <p>Connecting you directly with the people who grow your food.</p>
                </div>
                <div className="farmers-grid">
                    {featured.map(farmer => (
                        <div key={farmer.id} className="farmer-card" onClick={() => navigate(`/farmer/${farmer.id}`)}>
                            <div className="farmer-image-wrapper">
                                <img src={farmer.image} alt={farmer.name} />
                                <div className="rating">
                                    <Star size={14} fill="currentColor" />
                                    <span>4.9</span>
                                </div>
                            </div>
                            <div className="farmer-info">
                                <h3>{farmer.name}</h3>
                                <p className="location"><MapPin size={14} /> {farmer.location}</p>
                                <p className="description">{farmer.description}</p>
                                <button className="btn-visit">Visit Store</button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default FeaturedFarmers;
