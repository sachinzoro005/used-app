import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { productAPI } from '../services/api'

const Profile = () => {
  const [userProducts, setUserProducts] = useState([])
  const [loading, setLoading] = useState(true)

  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) {
      navigate('/login')
    } else {
      fetchUserProducts()
    }
  }, [user, navigate])

  const fetchUserProducts = async () => {
    try {
      const response = await productAPI.get('/user/my-products')
      setUserProducts(response.data)
    } catch (error) {
      console.error('Error fetching user products:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteProduct = async (productId) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productAPI.delete(`/${productId}`)
        setUserProducts(userProducts.filter(product => product._id !== productId))
      } catch (error) {
        console.error('Error deleting product:', error)
      }
    }
  }

  if (!user) {
    return null
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Your Profile</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* User Information */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Personal Information</h2>
          <div className="space-y-3">
            <div>
              <label className="font-medium text-gray-600">Name:</label>
              <p className="text-lg">{user.name}</p>
            </div>
            <div>
              <label className="font-medium text-gray-600">Email:</label>
              <p className="text-lg">{user.email}</p>
            </div>
            {user.phone && (
              <div>
                <label className="font-medium text-gray-600">Phone:</label>
                <p className="text-lg">{user.phone}</p>
              </div>
            )}
            {user.location && (
              <div>
                <label className="font-medium text-gray-600">Location:</label>
                <p className="text-lg">{user.location}</p>
              </div>
            )}
          </div>
        </div>

        {/* User's Products */}
        <div className="lg:col-span-2">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold">Your Products</h2>
              <button
                onClick={() => navigate('/add-product')}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add New Product
              </button>
            </div>

            {loading ? (
              <div className="text-center py-8">
                <div className="text-lg">Loading your products...</div>
              </div>
            ) : userProducts.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500 mb-4">You haven't listed any products yet.</p>
                <button
                  onClick={() => navigate('/add-product')}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  List Your First Product
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {userProducts.map(product => (
                  <div key={product._id} className="border rounded-lg p-4 flex justify-between items-center">
                    <div className="flex items-center space-x-4">
                      {product.images && product.images.length > 0 ? (
                        <img 
                          src={`http://localhost:5000/${product.images[0]}`} 
                          alt={product.title}
                          className="w-16 h-16 object-cover rounded"
                        />
                      ) : (
                        <div className="w-16 h-16 bg-gray-200 rounded flex items-center justify-center text-gray-500 text-xs">
                          No Image
                        </div>
                      )}
                      <div>
                        <h3 className="font-semibold">{product.title}</h3>
                        <p className="text-blue-600 font-bold">${product.price}</p>
                        <span className={`text-sm px-2 py-1 rounded-full ${
                          product.status === 'Available' ? 'bg-green-100 text-green-800' :
                          product.status === 'Sold' ? 'bg-red-100 text-red-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {product.status}
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-x-2">
                      <button
                        onClick={() => navigate(`/product/${product._id}`)}
                        className="bg-gray-600 text-white px-3 py-1 rounded hover:bg-gray-700 transition-colors"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(product._id)}
                        className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile