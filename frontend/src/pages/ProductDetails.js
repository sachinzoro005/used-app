import React, { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { productAPI } from '../services/api'

const ProductDetails = () => {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    fetchProduct()
  }, [id])

  const fetchProduct = async () => {
    try {
      setLoading(true)
      const response = await productAPI.get(`/${id}`)
      setProduct(response.data)
    } catch (error) {
      setError('Product not found')
      console.error('Error fetching product:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productAPI.delete(`/${id}`)
        navigate('/')
      } catch (error) {
        setError('Error deleting product')
      }
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg">Loading product details...</div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-semibold text-gray-600 mb-4">Product Not Found</h2>
        <Link to="/" className="text-blue-600 hover:text-blue-800">
          Back to Home
        </Link>
      </div>
    )
  }

  const isOwner = user && product.seller._id === user._id

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
          {/* Product Images */}
          <div>
            {product.images && product.images.length > 0 ? (
              <div className="space-y-4">
                <img 
                  src={`http://localhost:5000/${product.images[0]}`} 
                  alt={product.title}
                  className="w-full h-80 object-cover rounded-lg"
                />
                {product.images.length > 1 && (
                  <div className="grid grid-cols-3 gap-2">
                    {product.images.slice(1).map((image, index) => (
                      <img 
                        key={index}
                        src={`http://localhost:5000/${image}`} 
                        alt={`${product.title} ${index + 2}`}
                        className="w-full h-24 object-cover rounded-lg"
                      />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="w-full h-80 bg-gray-200 rounded-lg flex items-center justify-center text-gray-500">
                No Image Available
              </div>
            )}
          </div>

          {/* Product Details */}
          <div>
            <h1 className="text-3xl font-bold mb-4">{product.title}</h1>
            <div className="text-2xl font-bold text-blue-600 mb-4">${product.price}</div>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center">
                <span className="font-semibold w-24">Category:</span>
                <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                  {product.category}
                </span>
              </div>
              <div className="flex items-center">
                <span className="font-semibold w-24">Condition:</span>
                <span className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                  {product.condition}
                </span>
              </div>
              <div className="flex items-center">
                <span className="font-semibold w-24">Location:</span>
                <span>{product.location}</span>
              </div>
              <div className="flex items-center">
                <span className="font-semibold w-24">Status:</span>
                <span className={`px-3 py-1 rounded-full text-sm ${
                  product.status === 'Available' ? 'bg-green-100 text-green-800' :
                  product.status === 'Sold' ? 'bg-red-100 text-red-800' :
                  'bg-yellow-100 text-yellow-800'
                }`}>
                  {product.status}
                </span>
              </div>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-gray-700 whitespace-pre-line">{product.description}</p>
            </div>

            {/* Seller Information */}
            <div className="border-t pt-6">
              <h3 className="font-semibold mb-3">Seller Information</h3>
              <div className="space-y-2">
                <div className="flex items-center">
                  <span className="font-medium w-20">Name:</span>
                  <span>{product.seller.name}</span>
                </div>
                <div className="flex items-center">
                  <span className="font-medium w-20">Email:</span>
                  <span>{product.seller.email}</span>
                </div>
                {product.seller.phone && (
                  <div className="flex items-center">
                    <span className="font-medium w-20">Phone:</span>
                    <span>{product.seller.phone}</span>
                  </div>
                )}
                {product.seller.location && (
                  <div className="flex items-center">
                    <span className="font-medium w-20">Location:</span>
                    <span>{product.seller.location}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 space-y-3">
              {isOwner ? (
                <div className="space-x-4">
                  <button
                    onClick={handleDelete}
                    className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    Delete Product
                  </button>
                  <Link
                    to="/"
                    className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    Back to Home
                  </Link>
                </div>
              ) : (
                <div className="space-x-4">
                  <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors">
                    Contact Seller
                  </button>
                  <Link
                    to="/"
                    className="bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
                  >
                    Back to Home
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails