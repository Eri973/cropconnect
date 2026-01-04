import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Star, ShieldCheck, Truck, Clock, User, MapPin, MessageCircle, CheckCircle, Loader2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import api from '../services/api';
import ChatModal from '../components/ChatModal';
import './ProductDetail.css';

const ProductDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { allProducts, farmers, addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [activeImage, setActiveImage] = useState(0);
    const [isChatOpen, setIsChatOpen] = useState(false);

    // Review states
    const [reviewsList, setReviewsList] = useState([]);
    const [newRating, setNewRating] = useState(5);
    const [newComment, setNewComment] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [activeTab, setActiveTab] = useState('specs');

    const product = allProducts.find(p => p.id === parseInt(id));
    const farmer = (product && farmers) ? farmers.find(f => f.id === product.farmerId) : null;

    useEffect(() => {
        window.scrollTo(0, 0);
        loadReviews();
    }, [id]);

    const loadReviews = async () => {
        try {
            const data = await api.getReviews(id);
            setReviewsList(data);
        } catch (error) {
            console.error('Failed to load reviews:', error);
        }
    };

    if (!product) {
        return (
            <div className="product-detail-empty">
                <h2>Product not found</h2>
                <button className="btn-primary" onClick={() => navigate('/marketplace')}>Back to Marketplace</button>
            </div>
        );
    }

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addToCart(product);
        }
    };

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        const userPhone = localStorage.getItem('userPhone');
        const userName = localStorage.getItem('userName');

        if (!userPhone) {
            alert('Please login to leave a review');
            navigate('/login');
            return;
        }

        setIsSubmitting(true);
        try {
            const response = await api.addReview(id, {
                userName,
                userPhone,
                rating: newRating,
                comment: newComment
            });
            setReviewsList(prev => [response, ...prev]);
            setNewComment('');
            setNewRating(5);
            alert('Review submitted successfully!');
        } catch (error) {
            alert('Failed to submit review. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const averageRating = reviewsList.length > 0
        ? (reviewsList.reduce((sum, r) => sum + r.rating, 0) / reviewsList.length).toFixed(1)
        : 4.8; // Default mock average if no real reviews yet

    return (
        <div className="product-detail-container">
            <button className="back-link" onClick={() => navigate(-1)}>
                <ArrowLeft size={18} /> Back
            </button>

            <div className="product-detail-layout">
                {/* Image Section */}
                <div className="product-images-section">
                    <div className="main-image-container">
                        <img src={product.image} alt={product.name} className="main-image" />
                        {product.id % 3 === 0 && <span className="detail-badge">Fresh Harvest</span>}
                    </div>
                    <div className="thumbnail-grid">
                        <img src={product.image} alt="Thumbnail 1" className="thumbnail active" />
                        <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=200" alt="Thumbnail 2" className="thumbnail" />
                        <img src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=200" alt="Thumbnail 3" className="thumbnail" />
                    </div>
                </div>

                {/* Info Section */}
                <div className="product-info-section">
                    <nav className="breadcrumb">
                        <Link to="/marketplace">Marketplace</Link> /
                        <Link to={`/marketplace?category=${product.category}`}>{product.category}</Link>
                    </nav>

                    <h1 className="product-name">{product.name}</h1>

                    <div className="product-meta">
                        <div className="rating-summary">
                            <Star size={16} fill="#ffb703" color="#ffb703" />
                            <span style={{ fontWeight: 700, color: '#1b4332' }}>{averageRating}</span>
                            <span className="review-count">({reviewsList.length > 0 ? reviewsList.length : 12} Reviews)</span>
                        </div>
                        <span className="stock-status">In Stock</span>
                    </div>

                    <div className="product-price-large">
                        ₦{product.price.toLocaleString()} <span className="unit">/ {product.unit}</span>
                    </div>

                    <p className="product-description">
                        This {product.name.toLowerCase()} is harvested daily and grown under strict organic standards.
                        No artificial pesticides were used in the cultivation process. Perfect for healthy family meals.
                    </p>

                    <div className="farmer-highlight">
                        <img src={farmer?.image} alt={farmer?.name} className="farmer-thumb" />
                        <div className="farmer-details">
                            <span>Grown by</span>
                            <Link to={`/farmer/${farmer?.id}`} className="farmer-link">{farmer?.name}</Link>
                            <div className="farmer-location"><MapPin size={12} /> {farmer?.location}</div>
                        </div>
                    </div>

                    <div className="purchase-controls">
                        <div className="quantity-selector">
                            <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
                            <span>{quantity}</span>
                            <button onClick={() => setQuantity(q => q + 1)}>+</button>
                        </div>
                        <div style={{ display: 'flex', gap: '1rem', flex: 1 }}>
                            <button className="btn-add-to-cart" onClick={handleAddToCart} style={{ flex: 2 }}>
                                <ShoppingCart size={20} /> Add to Cart
                            </button>
                            <button
                                className="btn-chat-farmer"
                                onClick={() => {
                                    if (!localStorage.getItem('userPhone')) {
                                        alert('Please login to message the farmer');
                                        navigate('/login');
                                        return;
                                    }
                                    setIsChatOpen(true);
                                }}
                                style={{
                                    flex: 1,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: '0.5rem',
                                    background: '#e9f5ee',
                                    border: '1px solid #2d6a4f',
                                    color: '#2d6a4f',
                                    borderRadius: '8px',
                                    fontWeight: '600',
                                    cursor: 'pointer'
                                }}
                            >
                                <MessageCircle size={20} /> Chat
                            </button>
                        </div>
                    </div>

                    <ChatModal
                        isOpen={isChatOpen}
                        onClose={() => setIsChatOpen(false)}
                        partnerId={farmer?.id}
                        partnerName={farmer?.name}
                    />

                    <div className="trust-badges">
                        <div className="trust-badge">
                            <ShieldCheck size={20} />
                            <span>Verified Fresh</span>
                        </div>
                        <div className="trust-badge">
                            <Truck size={20} />
                            <span>Fast Delivery</span>
                        </div>
                        <div className="trust-badge">
                            <Clock size={20} />
                            <span>100% Organic</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs Section */}
            <div className="product-tabs">
                <div className="tab-headers">
                    <button className={`tab-header ${activeTab === 'specs' ? 'active' : ''}`} onClick={() => setActiveTab('specs')}>Specifications</button>
                    <button className={`tab-header ${activeTab === 'reviews' ? 'active' : ''}`} onClick={() => setActiveTab('reviews')}>Reviews ({reviewsList.length})</button>
                </div>
                <div className="tab-content">
                    {activeTab === 'specs' ? (
                        <div className="specs-grid">
                            <div className="spec-item"><strong>Origin:</strong> {farmer?.location}</div>
                            <div className="spec-item"><strong>Category:</strong> {product.category}</div>
                            <div className="spec-item"><strong>Shelf Life:</strong> 7 - 10 Days</div>
                            <div className="spec-item"><strong>Weight/Unit:</strong> 1 {product.unit}</div>
                        </div>
                    ) : (
                        <div className="reviews-section">
                            <h3>Customer Reviews</h3>
                            {reviewsList.length > 0 ? (
                                reviewsList.map(review => (
                                    <div key={review.id} className="review-card">
                                        <div className="review-header">
                                            <div className="user-info">
                                                <div className="user-avatar"><User size={20} /></div>
                                                <div>
                                                    <div className="user-name">{review.userName}</div>
                                                    <div className="review-date">{new Date(review.date).toLocaleDateString()}</div>
                                                    {review.verified && (
                                                        <span className="verified-badge">
                                                            <CheckCircle size={12} /> Verified Purchase
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="user-rating">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        size={14}
                                                        fill={i < review.rating ? "#ffb703" : "none"}
                                                        color={i < review.rating ? "#ffb703" : "#ccc"}
                                                    />
                                                ))}
                                            </div>
                                        </div>
                                        <p className="review-text">{review.comment}</p>
                                    </div>
                                ))
                            ) : (
                                <p style={{ color: '#7f8c8d', fontStyle: 'italic', marginBottom: '2rem' }}>No reviews yet. Be the first to share your experience!</p>
                            )}

                            {localStorage.getItem('userRole') !== 'farmer' && (
                                <div className="write-review-section">
                                    <h4>Write a Review</h4>
                                    <p>Share your thoughts with other community members.</p>

                                    <form onSubmit={handleReviewSubmit} className="review-form">
                                        <div className="rating-input-container">
                                            <label style={{ fontWeight: 600 }}>Your Rating</label>
                                            <div className="star-input-group">
                                                {[1, 2, 3, 4, 5].map((star) => (
                                                    <button
                                                        key={star}
                                                        type="button"
                                                        className="star-btn"
                                                        onClick={() => setNewRating(star)}
                                                    >
                                                        <Star
                                                            size={28}
                                                            fill={star <= newRating ? "#ffb703" : "none"}
                                                            color={star <= newRating ? "#ffb703" : "#ccc"}
                                                        />
                                                    </button>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="form-group">
                                            <label>Your Experience</label>
                                            <textarea
                                                placeholder="What did you like or dislike? How was the quality?"
                                                value={newComment}
                                                onChange={(e) => setNewComment(e.target.value)}
                                                required
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            className="btn-submit-review"
                                            disabled={isSubmitting || !newComment.trim()}
                                        >
                                            {isSubmitting ? (
                                                <><Loader2 size={18} className="submitting-loader" /> Posting...</>
                                            ) : 'Post Review'}
                                        </button>
                                    </form>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
