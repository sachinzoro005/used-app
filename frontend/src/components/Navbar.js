import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/?search=${encodeURIComponent(searchQuery)}`)
    }
  }

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="header">
      <div className="header-container">
        <nav className="nav-primary">
          {/* Logo */}
          <Link to="/" className="logo">
            <span className="logo-icon">🛒</span>
            Classifieds
          </Link>

          {/* Search Bar */}
          <div className="search-container">
            <form onSubmit={handleSearch}>
              <input
                type="text"
                className="search-box"
                placeholder="Find cars, mobile phones, and more..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="search-button">
                Search
              </button>
            </form>
          </div>

          {/* Navigation Actions */}
          <div className="nav-actions">
            {user ? (
              <>
                <Link to="/add-product" className="sell-btn">
                  <span>+</span>
                  <span>Sell</span>
                </Link>
                <div className="flex items-center gap-4">
                  <Link to="/profile" className="text-olx-green font-medium">
                    {user.name}
                  </Link>
                  <button 
                    onClick={handleLogout}
                    className="login-btn"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="login-btn">
                  Login
                </Link>
                <Link to="/add-product" className="sell-btn">
                  <span>+</span>
                  <span>Sell</span>
                </Link>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Navbar