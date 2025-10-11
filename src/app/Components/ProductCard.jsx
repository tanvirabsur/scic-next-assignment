'use client'
import { Heart, ShoppingCart, Star, Zap } from 'lucide-react';
import { useState } from 'react';

export default function ProductCard() {
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  // Dummy product data
  const product = {
    id: 1,
    name: "Premium Wireless Headphones",
    price: 129.99,
    originalPrice: 199.99,
    rating: 4.8,
    reviews: 324,
    badge: "Sale",
    discount: 35,
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop",
      "https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=500&h=500&fit=crop"
    ],
    colors: ["Black", "Silver", "Blue"],
    inStock: true,
    bestseller: true,
    description: "Experience crystal-clear audio with active noise cancellation"
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
        
        {/* Image Section */}
        <div className="relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 aspect-square group">
          {/* Badges */}
          <div className="absolute top-4 left-4 z-20 flex gap-2">
            {product.badge && (
              <div className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                {product.badge}
              </div>
            )}
            {product.bestseller && (
              <div className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
                <Zap size={14} /> Bestseller
              </div>
            )}
          </div>

          {/* Discount Badge */}
          <div className="absolute top-4 right-4 bg-black text-white px-3 py-1 rounded-lg text-sm font-bold">
            -{product.discount}%
          </div>

          {/* Heart Button */}
          <button
            onClick={() => setIsFavorite(!isFavorite)}
            className="absolute top-4 right-16 z-20 bg-white rounded-full p-2 shadow-lg hover:scale-110 transition-transform duration-200"
          >
            <Heart
              size={20}
              className={isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"}
            />
          </button>

          {/* Main Image */}
          <img
            src={product.images[imageIndex]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />

          {/* Image Thumbnails */}
          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setImageIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === imageIndex
                    ? "bg-white w-6"
                    : "bg-white/50 hover:bg-white/75"
                }`}
              />
            ))}
          </div>

          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <button className="bg-white text-black px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Quick View
            </button>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 space-y-4">
          {/* Title */}
          <h3 className="text-lg font-bold text-gray-800 hover:text-blue-600 cursor-pointer transition-colors line-clamp-2">
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-600 line-clamp-2">
            {product.description}
          </p>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={16}
                  className={i < Math.floor(product.rating) ? "fill-yellow-400 text-yellow-400" : "fill-gray-300 text-gray-300"}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-gray-700">{product.rating}</span>
            <span className="text-sm text-gray-500">({product.reviews})</span>
          </div>

          {/* Colors */}
          <div className="flex gap-2">
            {product.colors.map((color) => (
              <button
                key={color}
                className="px-3 py-1 text-xs font-medium border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {color}
              </button>
            ))}
          </div>

          {/* Price Section */}
          <div className="flex items-baseline gap-2 pt-2">
            <span className="text-2xl font-bold text-gray-900">${product.price}</span>
            <span className="text-sm text-gray-500 line-through">${product.originalPrice}</span>
          </div>

          {/* Stock Status */}
          <div className={`text-sm font-medium ${product.inStock ? "text-green-600" : "text-red-600"}`}>
            {product.inStock ? "✓ In Stock" : "Out of Stock"}
          </div>

          {/* Quantity Selector */}
          <div className="flex items-center gap-3 bg-gray-100 w-fit px-3 py-2 rounded-lg">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="text-gray-600 hover:text-gray-900 font-bold text-lg"
            >
              −
            </button>
            <span className="w-8 text-center font-semibold">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="text-gray-600 hover:text-gray-900 font-bold text-lg"
            >
              +
            </button>
          </div>

          {/* Add to Cart Button */}
          <button className="w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:from-blue-700 hover:to-blue-800 transition-all transform hover:scale-105 active:scale-95">
            <ShoppingCart size={20} />
            Add to Cart
          </button>

          {/* Secondary Actions */}
          <div className="flex gap-2 pt-2">
            <button className="flex-1 border-2 border-gray-300 text-gray-700 py-2 rounded-lg font-semibold hover:border-gray-400 transition-colors">
              Save for Later
            </button>
            <button className="flex-1 border-2 border-gray-300 text-gray-700 py-2 rounded-lg font-semibold hover:border-gray-400 transition-colors">
              Compare
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}