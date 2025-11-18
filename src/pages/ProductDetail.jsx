import { useState } from 'react';
import { useCart } from '../context/CartContext';
import './ProductDetail.css';

const ProductDetail = ({ product, onBack }) => {
  const [quantity, setQuantity] = useState(1);
  const [showNotification, setShowNotification] = useState(false);
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  const averageRating = product.reviews.length > 0
    ? (product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length).toFixed(1)
    : 0;

  return (
    <div className="product-detail">
      {showNotification && (
        <div className="notification">
          ✓ Added to cart successfully!
        </div>
      )}

      <button className="back-btn" onClick={onBack}>
        ← Back to Products
      </button>

      <div className="product-detail-container">
        <div className="product-image-section">
          <div className="product-emoji-large">{product.emoji}</div>
        </div>

        <div className="product-info-section">
          <h1 className="product-title">{product.name}</h1>
          <div className="product-meta">
            <span className="product-category-badge">{product.category}</span>
            <div className="product-rating">
              {'⭐'.repeat(Math.round(averageRating))}
              <span className="rating-text">
                {averageRating} ({product.reviews.length} reviews)
              </span>
            </div>
          </div>

          <p className="product-description">{product.description}</p>

          <div className="product-price-large">${product.price.toFixed(2)}</div>

          <div className="quantity-selector">
            <label>Quantity:</label>
            <div className="quantity-controls">
              <button onClick={() => handleQuantityChange(-1)}>−</button>
              <span className="quantity-display">{quantity}</span>
              <button onClick={() => handleQuantityChange(1)}>+</button>
            </div>
          </div>

          <button className="add-to-cart-btn" onClick={handleAddToCart}>
            Add to Cart - ${(product.price * quantity).toFixed(2)}
          </button>
        </div>
      </div>

      <div className="reviews-section">
        <h2>Customer Reviews</h2>
        {product.reviews.length > 0 ? (
          <div className="reviews-list">
            {product.reviews.map(review => (
              <div key={review.id} className="review-card">
                <div className="review-header">
                  <span className="review-user">{review.user}</span>
                  <span className="review-rating">
                    {'⭐'.repeat(review.rating)}
                  </span>
                </div>
                <p className="review-comment">{review.comment}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="no-reviews">No reviews yet. Be the first to review!</p>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
