import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ product, farmer }) => {
    const { addToCart } = useCart();

    return (
        <div className="product-card card-hover stagger-item">
            <Link to={`/product/${product.id}`} className="product-card-link">
                <div className="product-image-container">
                    <img src={product.image} alt={product.name} className="product-image" />
                    <span className="product-category">{product.category}</span>
                    {product.id % 3 === 0 && <span className="product-badge animate-pulse">Fresh Harvest</span>}
                </div>
            </Link>
            <div className="product-info">
                <div className="product-header">
                    <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
                        <h3 className="product-title">{product.name}</h3>
                    </Link>
                    <span className="product-price">₦{product.price.toLocaleString()} / {product.unit}</span>
                </div>
                <p className="farmer-name">By {farmer ? farmer.name : 'Unknown Farmer'}</p>
                <button className="btn-add btn-hover-lift ripple" onClick={() => addToCart(product)}>Add to Cart</button>
            </div>
        </div>
    );
};

export default ProductCard;
