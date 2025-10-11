'use client'
import { useState } from 'react';
import { Heart, Share2, Star, ShoppingCart, Truck, Shield, RotateCcw, Check, Minus, Plus, ChevronRight } from 'lucide-react';
import { useParams } from 'next/navigation';
import useFetch from '@/hooks/useFetch';

export default function ProductDetailsPage() {
  const {id} = useParams();
  console.log(id);
  const {data} = useFetch('/products.json') 
  const product = data?.products?.find(p => p.id === parseInt(id));
  console.log(product);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(0);
  const [selectedSize, setSelectedSize] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeTab, setActiveTab] = useState('details');





  if (!product) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }
 
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <a href="#" className="hover:text-gray-900">Home</a>
            <ChevronRight size={16} />
            <a href="#" className="hover:text-gray-900">{product?.category}</a>
            <ChevronRight size={16} />
            <a href="#" className="hover:text-gray-900">{product?.subcategory}</a>
            <ChevronRight size={16} />
            <span className="text-gray-900">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="bg-white rounded-lg overflow-hidden sticky top-4">
              <div className="relative bg-gray-100 aspect-square">
                {product.badge && (
                  <div className="absolute top-4 left-4 z-10 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {product.badge}
                  </div>
                )}
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.discount && (
                  <div className="absolute top-4 right-4 bg-black text-white px-3 py-1 rounded-lg font-bold">
                    -{product.discount}%
                  </div>
                )}
              </div>
            </div>

            {/* Thumbnail Gallery */}
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                    idx === selectedImage ? 'border-blue-600' : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Breadcrumb info */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                {product.bestseller && (
                  <span className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-semibold">⭐ Bestseller</span>
                )}
                <span className="text-sm text-gray-600">{product.reviews} reviews</span>
              </div>
              <h1 className="text-4xl font-bold text-gray-900">{product.name}</h1>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    className={i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "fill-gray-300 text-gray-300"}
                  />
                ))}
              </div>
              <span className="text-lg font-semibold text-gray-900">{product.rating}</span>
              <span className="text-gray-600">({product.reviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="bg-blue-50 p-4 rounded-lg">
              <div className="flex items-baseline gap-3">
                <span className="text-4xl font-bold text-gray-900">${product.price}</span>
                <span className="text-xl text-gray-500 line-through">${product.originalPrice}</span>
                <span className="text-xl font-bold text-red-600">Save {product.discount}%</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-gray-600 text-lg leading-relaxed">{product.longDescription}</p>

            {/* Stock Status */}
            <div className={`flex items-center gap-2 text-lg font-semibold ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
              <Check size={20} />
              {product.inStock ? `In Stock (${product.stockQuantity} available)` : 'Out of Stock'}
            </div>

            {/* Colors */}
            <div>
              <h3 className="text-sm font-semibold text-gray-900 mb-3">Color: {product.colors[selectedColor].name}</h3>
              <div className="flex gap-3">
                {product.colors.map((color, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedColor(idx)}
                    className={`w-12 h-12 rounded-full border-2 transition-all ${
                      idx === selectedColor ? 'border-gray-900 ring-2 ring-blue-500' : 'border-gray-300'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                  />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <h3 className="text-sm font-semibold text-gray-900">Quantity:</h3>
              <div className="flex items-center gap-3 bg-gray-100 w-fit px-4 py-2 rounded-lg">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-gray-600 hover:text-gray-900">
                  <Minus size={18} />
                </button>
                <span className="w-8 text-center font-semibold text-lg">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="text-gray-600 hover:text-gray-900">
                  <Plus size={18} />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <button className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 text-white py-4 rounded-lg font-bold flex items-center justify-center gap-2 hover:from-blue-700 hover:to-blue-800 transition-all text-lg">
                <ShoppingCart size={24} />
                Add to Cart
              </button>
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="w-16 bg-gray-100 hover:bg-gray-200 rounded-lg transition-all flex items-center justify-center"
              >
                <Heart size={24} className={isFavorite ? "fill-red-500 text-red-500" : "text-gray-600"} />
              </button>
              <button className="w-16 bg-gray-100 hover:bg-gray-200 rounded-lg transition-all flex items-center justify-center">
                <Share2 size={24} className="text-gray-600" />
              </button>
            </div>

            {/* Benefits */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t">
              <div className="text-center">
                <Truck size={32} className="mx-auto text-blue-600 mb-2" />
                <p className="text-sm font-semibold text-gray-900">Free Shipping</p>
                <p className="text-xs text-gray-600">Over ${product.shipping.freeShippingMinimum}</p>
              </div>
              <div className="text-center">
                <Shield size={32} className="mx-auto text-blue-600 mb-2" />
                <p className="text-sm font-semibold text-gray-900">{product.warranty.months} Month</p>
                <p className="text-xs text-gray-600">Warranty</p>
              </div>
              <div className="text-center">
                <RotateCcw size={32} className="mx-auto text-blue-600 mb-2" />
                <p className="text-sm font-semibold text-gray-900">{product.returns.daysAllowed} Day</p>
                <p className="text-xs text-gray-600">Easy Returns</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-16">
          <div className="bg-white rounded-lg">
            <div className="border-b">
              <div className="flex gap-8 px-6">
                {['details', 'specs', 'reviews', 'shipping'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`py-4 px-2 font-semibold border-b-2 transition-all capitalize ${
                      activeTab === tab
                        ? 'text-blue-600 border-blue-600'
                        : 'text-gray-600 border-transparent hover:text-gray-900'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6">
              {activeTab === 'details' && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Product Details</h3>
                  <p className="text-gray-600 leading-relaxed">{product.longDescription}</p>
                  <h4 className="text-lg font-bold text-gray-900 mt-6 mb-3">Key Features:</h4>
                  <ul className="grid grid-cols-2 gap-3">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex gap-2 text-gray-600">
                        <Check size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {activeTab === 'specs' && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Technical Specifications</h3>
                  <div className="grid grid-cols-2 gap-6">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key}>
                        <p className="text-sm text-gray-600 capitalize">{key}</p>
                        <p className="text-lg font-semibold text-gray-900">{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-900">Customer Reviews</h3>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700">
                      Write a Review
                    </button>
                  </div>
                  {product.customerReviews.map((review) => (
                    <div key={review.id} className="border-b pb-6">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <div className="flex gap-1 mb-1">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                size={16}
                                className={i < review.rating ? "fill-yellow-400 text-yellow-400" : "fill-gray-300 text-gray-300"}
                              />
                            ))}
                          </div>
                          <p className="font-bold text-gray-900">{review.title}</p>
                        </div>
                        {review.verified && (
                          <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded">✓ Verified</span>
                        )}
                      </div>
                      <p className="text-gray-600 text-sm mb-2">{review.content}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <span>By <strong>{review.author}</strong></span>
                        <span>{review.date}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'shipping' && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Shipping & Returns</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">📦 Shipping</h4>
                      <ul className="space-y-2 text-gray-600">
                        <li>• Estimated delivery: {product.shipping.estimatedDays} business days</li>
                        <li>• Shipping cost: ${product.shipping.shippingCost}</li>
                        <li>• Free shipping on orders over ${product.shipping.freeShippingMinimum}</li>
                        <li>• Tracking available: {product.shipping.trackingAvailable ? 'Yes' : 'No'}</li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 mb-2">↩️ Returns & Warranty</h4>
                      <ul className="space-y-2 text-gray-600">
                        <li>• Return window: {product.returns.daysAllowed} days</li>
                        <li>• Restocking fee: {product.returns.restockingFee === 0 ? 'None' : `$${product.returns.restockingFee}`}</li>
                        <li>• Warranty: {product.warranty.months} months</li>
                        <li>• Coverage: {product.warranty.coverage}</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Vendor Info */}
        <div className="mt-12 bg-white rounded-lg p-6">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">About the Seller</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-lg font-bold text-gray-900 mb-4">{product.vendor.name}</h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Seller Rating:</span>
                  <div className="flex items-center gap-1">
                    <Star size={18} className="fill-yellow-400 text-yellow-400" />
                    <span className="font-bold text-gray-900">{product.vendor.rating}</span>
                    <span className="text-gray-600">({product.vendor.reviews} reviews)</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Response Time:</span>
                  <span className="font-semibold text-gray-900">{product.vendor.responseTime}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Return Rate:</span>
                  <span className="font-semibold text-gray-900">{product.vendor.returnRate}</span>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700">
                Contact Seller
              </button>
              <button className="flex-1 border-2 border-blue-600 text-blue-600 py-3 rounded-lg font-semibold hover:bg-blue-50">
                View Store
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}