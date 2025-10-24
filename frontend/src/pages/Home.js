import React, { useState, useEffect } from 'react'
import { productAPI } from '../services/api'
import ProductCard from '../components/ProductCard'

const Home = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [categories] = useState([
    { name: 'Mobile Phones', icon: '📱' },
    { name: 'Cars', icon: '🚗' },
    { name: 'Motorcycles', icon: '🏍️' },
    { name: 'Houses', icon: '🏠' },
    { name: 'TV & Video', icon: '📺' },
    { name: 'Tablets', icon: '📱' },
    { name: 'Land & Plots', icon: '🏞️' },
    { name: 'Jobs', icon: '💼' }
  ])

  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await productAPI.get('/')
      setProducts(response.data.products)
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="app">
      {/* Location Banner */}
      <div className="location-banner">
        <span>🌍 Looking for deals in your area? </span>
        <a href="#location">Set your location</a>
      </div>

      <main className="main-container">
        {/* Hero Section */}
        <section className="hero-banner">
          <div className="hero-content">
            <h1 className="hero-title">
              Buy and Sell Anything
            </h1>
            <p className="hero-subtitle">
              Find great deals on everything from cars to mobile phones
            </p>
            <div className="hero-search">
              <form className="search-container">
                <input
                  type="text"
                  className="search-box"
                  placeholder="What are you looking for?"
                />
                <button type="submit" className="search-button">
                  Search
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="categories-section">
          <h2 className="section-title">Popular Categories</h2>
          <div className="categories-grid">
            {categories.map((category, index) => (
              <a key={index} href="#" className="category-card">
                <div className="category-icon">{category.icon}</div>
                <div className="category-name">{category.name}</div>
              </a>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section className="products-section">
          <div className="section-header">
            <h2 className="section-title">Fresh Recommendations</h2>
            <a href="#" className="view-all">
              View all <span>→</span>
            </a>
          </div>

          {loading ? (
            <div className="products-grid">
              {[...Array(8)].map((_, index) => (
                <div key={index} className="product-card-olx">
                  <div className="product-image-container">
                    <div className="skeleton skeleton-image"></div>
                  </div>
                  <div className="product-details">
                    <div className="skeleton skeleton-text" style={{width: '80px'}}></div>
                    <div className="skeleton skeleton-text" style={{width: '100%'}}></div>
                    <div className="skeleton skeleton-text" style={{width: '60px'}}></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="products-grid">
              {products.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Mobile Navigation */}
      <nav className="mobile-nav">
        <div className="mobile-nav-items">
          <a href="/" className="mobile-nav-item active">
            <span className="mobile-nav-icon">🏠</span>
            <span>Home</span>
          </a>
          <a href="/search" className="mobile-nav-item">
            <span className="mobile-nav-icon">🔍</span>
            <span>Search</span>
          </a>
          <a href="/add-product" className="mobile-nav-item">
            <span className="mobile-nav-icon">➕</span>
            <span>Sell</span>
          </a>
          <a href="/chat" className="mobile-nav-item">
            <span className="mobile-nav-icon">💬</span>
            <span>Chat</span>
          </a>
          <a href="/profile" className="mobile-nav-item">
            <span className="mobile-nav-icon">👤</span>
            <span>My OLX</span>
          </a>
        </div>
      </nav>
    </div>
  )
}

export default Home