import './LoadingSkeleton.css';

const LoadingSkeleton = ({ type = 'product' }) => {
    if (type === 'product') {
        return (
            <div className="product-card skeleton-card">
                <div className="skeleton skeleton-image"></div>
                <div className="skeleton-content">
                    <div className="skeleton skeleton-title"></div>
                    <div className="skeleton skeleton-text"></div>
                    <div className="skeleton skeleton-button"></div>
                </div>
            </div>
        );
    }

    if (type === 'list') {
        return (
            <div className="skeleton-list-item">
                <div className="skeleton skeleton-avatar"></div>
                <div className="skeleton-list-content">
                    <div className="skeleton skeleton-text-line"></div>
                    <div className="skeleton skeleton-text-line-short"></div>
                </div>
            </div>
        );
    }

    return <div className="skeleton skeleton-default"></div>;
};

export default LoadingSkeleton;
