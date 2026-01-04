import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, MessageCircle, CheckCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';
import ChatModal from '../components/ChatModal';
import './Profile.css'; // Reusing the profile styles
import './Marketplace.css'; // Reusing product grid styles

const FarmerStore = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { allProducts, farmers } = useCart();
    const [isChatOpen, setIsChatOpen] = React.useState(false);

    // Find the farmer
    const farmer = farmers.find(f => f.id === parseInt(id));

    if (!farmer) {
        return (
            <div className="dashboard-container">
                <div style={{ padding: '2rem', textAlign: 'center' }}>
                    <h2>Farmer not found</h2>
                    <button className="btn-primary" onClick={() => navigate('/marketplace')}>Back to Marketplace</button>
                </div>
            </div>
        );
    }

    // Filter products for this farmer
    const farmerProducts = allProducts.filter(p => p.farmerId === parseInt(id));

    // Internal chat handler
    const handleContact = () => {
        const userPhone = localStorage.getItem('userPhone');
        if (!userPhone) {
            alert('Please login with your phone number to message this farmer.');
            navigate('/login');
            return;
        }
        setIsChatOpen(true);
    };

    return (
        <div className="dashboard-container">

            <div className="profile-header" style={{ background: 'linear-gradient(135deg, #1b4332, #2d6a4f)' }}>
                <div className="profile-avatar-wrapper">
                    <img
                        src={farmer.image}
                        alt={farmer.name}
                        className="profile-avatar"
                    />
                </div>
                <div className="profile-name-display">
                    <h2>{farmer.name}</h2>
                    <span className="profile-role-badge"><CheckCircle size={14} style={{ display: 'inline', marginRight: '0.25rem' }} />Verified Farmer</span>
                    <p style={{ marginTop: '0.5rem', opacity: 0.9 }}><MapPin size={16} style={{ display: 'inline', marginRight: '0.25rem' }} />{farmer.location}</p>
                </div>
            </div>

            <div className="profile-content">
                <div className="profile-container" style={{ maxWidth: '1000px' }}>
                    {/* About Section */}
                    <div className="profile-card" style={{ padding: '1.5rem' }}>
                        <h3 style={{ marginBottom: '1rem', color: '#2d6a4f' }}>About Us</h3>
                        <p style={{ lineHeight: 1.6, color: '#444' }}>{farmer.description}</p>

                        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                            <button className="btn-save" onClick={handleContact} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: '#2d6a4f', borderColor: '#1b4332' }}>
                                <MessageCircle size={16} style={{ display: 'inline', marginRight: '0.25rem' }} />Send Direct Message
                            </button>
                            <button className="btn-cancel" onClick={() => navigate('/marketplace')}>
                                ← Back to Market
                            </button>
                        </div>
                    </div>

                    <ChatModal
                        isOpen={isChatOpen}
                        onClose={() => setIsChatOpen(false)}
                        partnerId={farmer.id}
                        partnerName={farmer.name}
                    />

                    {/* Storefront Section */}
                    <h3 style={{ margin: '2rem 0 1rem', fontSize: '1.5rem' }}>Available Produce ({farmerProducts.length})</h3>

                    {farmerProducts.length > 0 ? (
                        <div className="product-grid">
                            {farmerProducts.map(product => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    farmer={farmer}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="empty-state">
                            <p>This farmer has no products listed at the moment.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FarmerStore;
