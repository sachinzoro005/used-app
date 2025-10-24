import React from 'react'
import { Link } from 'react-router-dom'

const ProductCard = ({ product }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-PK', {
      style: 'currency',
      currency: 'PKR',
      maximumFractionDigits: 0
    }).format(price).replace('PKR', 'Rs ');
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    const now = new Date()
    const diffTime = Math.abs(now - date)
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    
    if (diffDays === 1) return '1 day ago'
    if (diffDays < 7) return `${diffDays} days ago`
    if (diffDays < 30) return `${Math.ceil(diffDays / 7)} weeks ago`
    return date.toLocaleDateString()
  }

  return (
    <Link to={`/product/${product._id}`} className="product-card-olx">
      <div className="product-image-container">
        {product.images && product.images.length > 0 ? (
          <img 
            src={`http://localhost:5000/${product.images[0]}`} 
            alt={product.title}
            className="product-image"
          />
        ) : (
          <div className="no-image">
            <span>No Image</span>
          </div>
        )}
        <div className="product-badge">
          {product.condition}
        </div>
      </div>
      
      <div className="product-details">
        <div className="product-price">
          {formatPrice(product.price)}
        </div>
        <h3 className="product-title">
          {product.title}
        </h3>
        <div className="product-location">
          <span>📍</span>
          <span>{product.location}</span>
        </div>
        <div className="product-time">
          {formatDate(product.createdAt)}
        </div>
      </div>
    </Link>
  )
}

export default ProductCard