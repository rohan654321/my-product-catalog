'use client';

import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image'; // Add this import
import { useState } from 'react';
import productsData from '@/data/products.json';
import { 
  // ArrowLeft is removed since it's not used
  ShoppingCart, 
  Heart, 
  Share2, 
  Check, 
  Star, 
  Truck, 
  Shield, 
  RotateCcw,
  ChevronRight,
  Minus,
  Plus,
  Package,
  Clock,
  Award
} from 'lucide-react';

export default function ProductDetailPage() {
  const params = useParams();
  const id = parseInt(params.id as string);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState<'specs' | 'description' | 'reviews'>('specs');

  // Find product by ID
  const product = productsData.products.find(p => p.id === id);

  if (!product) {
    notFound();
  }

  // Get related products (same category, different product)
  const relatedProducts = productsData.products
    .filter(p => p.category === product.category && p.id !== id)
    .slice(0, 4);

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const increaseQuantity = () => setQuantity(prev => prev + 1);
  const decreaseQuantity = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-gray-100 sticky top-16 z-30 shadow-sm">
        <div className="container-custom py-4">
          <div className="flex items-center gap-2 text-sm text-gray-500 flex-wrap">
            <Link href="/" className="hover:text-indigo-600 transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/categories" className="hover:text-indigo-600 transition-colors">Categories</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href={`/categories/${product.category.toLowerCase()}`} className="hover:text-indigo-600 transition-colors">
              {product.category}
            </Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gray-900 font-medium truncate">{product.itemname}</span>
          </div>
        </div>
      </div>

      {/* Product Main Section */}
      <div className="container-custom py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 shadow-xl group">
              {/* Fix: Replace img with Image component */}
              <Image
                src={product.image}
                alt={product.itemname}
                width={800}
                height={600}
                className="w-full h-auto object-cover rounded-2xl transition-transform duration-500 group-hover:scale-105"
              />
              {!product.inStock && (
                <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-xl font-bold text-sm">
                  Out of Stock
                </div>
              )}
              {product.inStock && (
                <div className="absolute top-4 left-4 bg-green-500 text-white px-4 py-2 rounded-xl font-bold text-sm flex items-center gap-1">
                  <Check className="w-4 h-4" />
                  In Stock
                </div>
              )}
              {product.rating && product.rating >= 4.8 && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1.5 rounded-xl font-bold text-sm flex items-center gap-1 shadow-lg">
                  <Award className="w-3 h-3" />
                  Best Seller
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-semibold mb-3">
                {product.category}
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight">
                {product.itemname}
              </h1>
              
              {/* Rating */}
              {product.rating && (
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-5 h-5 ${i < Math.floor(product.rating!) ? 'fill-yellow-500 text-yellow-500' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <span className="text-gray-600 font-medium">{product.rating}</span>
                  <span className="text-gray-400">| 128 verified reviews</span>
                </div>
              )}
              
              {/* Price */}
              {product.price && (
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-4xl font-bold text-indigo-600">${product.price.toLocaleString()}</span>
                  {product.price > 1000 && (
                    <>
                      <span className="text-sm text-gray-500 line-through">${(product.price * 1.15).toFixed(0)}</span>
                      <span className="text-sm bg-green-100 text-green-700 px-2 py-1 rounded-lg font-semibold">Save 15%</span>
                    </>
                  )}
                </div>
              )}
              
              {/* Short Description */}
              <p className="text-gray-600 leading-relaxed">
                {product.description || `Experience the premium quality of ${product.itemname}. Engineered with cutting-edge technology and meticulous attention to detail.`}
              </p>
            </div>

            {/* Tabs for Specifications and Description */}
            <div className="border-t border-gray-200 pt-6">
              <div className="flex gap-4 border-b border-gray-200">
                <button
                  onClick={() => setActiveTab('specs')}
                  className={`pb-3 px-2 font-semibold transition-all relative ${
                    activeTab === 'specs' ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Specifications
                  {activeTab === 'specs' && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('description')}
                  className={`pb-3 px-2 font-semibold transition-all relative ${
                    activeTab === 'description' ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Description
                  {activeTab === 'description' && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full" />
                  )}
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`pb-3 px-2 font-semibold transition-all relative ${
                    activeTab === 'reviews' ? 'text-indigo-600' : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Reviews (128)
                  {activeTab === 'reviews' && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600 rounded-full" />
                  )}
                </button>
              </div>

              <div className="mt-6">
                {activeTab === 'specs' && (
                  <div className="bg-gray-50 rounded-xl overflow-hidden border border-gray-200">
                    {product.itemprops.map((prop, idx) => (
                      <div
                        key={idx}
                        className={`flex px-5 py-3 ${idx !== product.itemprops.length - 1 ? 'border-b border-gray-200' : ''}`}
                      >
                        <span className="w-2/5 text-gray-600 font-medium">{prop.label}</span>
                        <span className="w-3/5 text-gray-900 font-medium">{prop.value}</span>
                      </div>
                    ))}
                  </div>
                )}

                {activeTab === 'description' && (
                  <div className="prose max-w-none">
                    <p className="text-gray-600 leading-relaxed">
                      {product.description || `The ${product.itemname} represents the pinnacle of engineering and design in the ${product.category} category. Every detail has been carefully considered to provide you with an exceptional experience.

Key highlights include:
• Premium build quality and materials
• Advanced technology integration
• User-friendly interface and controls
• Energy-efficient operation
• Comprehensive warranty coverage

Whether you're a professional or an enthusiast, the ${product.itemname} delivers outstanding performance and reliability that you can count on.`}
                    </p>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                      <div className="text-center">
                        <div className="text-4xl font-bold text-gray-900">{product.rating || 4.7}</div>
                        <div className="flex items-center gap-0.5 mt-1">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                          ))}
                        </div>
                        <div className="text-xs text-gray-500 mt-1">Based on 128 reviews</div>
                      </div>
                      <div className="flex-1 space-y-2">
                        {[5, 4, 3, 2, 1].map(rating => (
                          <div key={rating} className="flex items-center gap-2 text-sm">
                            <span className="w-8">{rating}★</span>
                            <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-yellow-500 rounded-full" 
                                style={{ width: rating === 5 ? '70%' : rating === 4 ? '20%' : '5%' }}
                              />
                            </div>
                            <span className="text-gray-500 text-xs w-8">
                              {rating === 5 ? '90' : rating === 4 ? '25' : rating === 3 ? '8' : '5'} reviews
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <button className="w-full py-3 border-2 border-indigo-600 text-indigo-600 rounded-xl font-semibold hover:bg-indigo-50 transition-colors">
                      Write a Review
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4 pt-2">
              <span className="font-semibold text-gray-900">Quantity:</span>
              <div className="flex items-center gap-3 bg-gray-100 rounded-xl p-1">
                <button
                  onClick={decreaseQuantity}
                  className="w-8 h-8 rounded-lg bg-white hover:bg-gray-200 flex items-center justify-center transition-colors shadow-sm"
                >
                  <Minus className="w-4 h-4 text-gray-600" />
                </button>
                <span className="w-12 text-center font-semibold text-gray-900">{quantity}</span>
                <button
                  onClick={increaseQuantity}
                  className="w-8 h-8 rounded-lg bg-white hover:bg-gray-200 flex items-center justify-center transition-colors shadow-sm"
                >
                  <Plus className="w-4 h-4 text-gray-600" />
                </button>
              </div>
              <div className="text-sm text-gray-500">
                {product.inStock ? `${quantity} item${quantity > 1 ? 's' : ''} added` : 'Out of stock'}
              </div>
            </div>

            {/* Delivery Info */}
            <div className="bg-gray-50 rounded-xl p-4 flex items-center gap-3">
              <Clock className="w-5 h-5 text-indigo-600" />
              <div>
                <p className="text-sm font-semibold text-gray-900">Free Delivery</p>
                <p className="text-xs text-gray-500">Get it by {new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
              </div>
            </div>

            {/* Features/Benefits */}
            <div className="grid grid-cols-3 gap-3">
              <div className="text-center p-3 bg-gray-50 rounded-xl hover:bg-indigo-50 transition-colors">
                <Truck className="w-6 h-6 text-indigo-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-gray-700">Free Shipping</p>
                <p className="text-xs text-gray-500">On orders $50+</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-xl hover:bg-indigo-50 transition-colors">
                <Shield className="w-6 h-6 text-indigo-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-gray-700">2 Year Warranty</p>
                <p className="text-xs text-gray-500">Full coverage</p>
              </div>
              <div className="text-center p-3 bg-gray-50 rounded-xl hover:bg-indigo-50 transition-colors">
                <RotateCcw className="w-6 h-6 text-indigo-600 mx-auto mb-1" />
                <p className="text-xs font-semibold text-gray-700">30 Day Returns</p>
                <p className="text-xs text-gray-500">Hassle-free</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-bold text-white transition-all transform hover:-translate-y-1 shadow-lg ${
                  product.inStock
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-indigo-500/30'
                    : 'bg-gray-400 cursor-not-allowed'
                }`}
              >
                {addedToCart ? (
                  <>
                    <Check className="w-5 h-5" />
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart - ${(product.price! * quantity).toLocaleString()}
                  </>
                )}
              </button>
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`px-6 py-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-center gap-2 ${
                  isWishlisted
                    ? 'border-red-500 bg-red-50 text-red-500'
                    : 'border-gray-300 hover:border-red-500 hover:text-red-500'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500' : ''}`} />
                <span className="font-medium hidden sm:inline">{isWishlisted ? 'Added to Wishlist' : 'Add to Wishlist'}</span>
              </button>
              <button className="px-6 py-4 rounded-xl border-2 border-gray-300 hover:border-indigo-600 transition-all duration-200 hover:bg-indigo-50">
                <Share2 className="w-5 h-5 text-gray-600 hover:text-indigo-600" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="bg-gray-50 py-16 mt-8">
          <div className="container-custom">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold text-gray-900">You might also like</h2>
                <p className="text-gray-500 mt-1">Similar products in {product.category}</p>
              </div>
              <Link 
                href={`/categories/${product.category.toLowerCase()}`}
                className="text-indigo-600 font-semibold hover:gap-2 transition-all flex items-center gap-1 group"
              >
                View All
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(related => (
                <Link href={`/product/${related.id}`} key={related.id}>
                  <div className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                    <div className="relative h-48 overflow-hidden bg-gray-100">
                      {/* Fix: Replace img with Image component */}
                      <Image 
                        src={related.image} 
                        alt={related.itemname} 
                        width={400}
                        height={300}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <div className="text-xs text-indigo-600 font-semibold mb-1">{related.category}</div>
                      <h3 className="font-bold text-gray-900 text-sm line-clamp-1">{related.itemname}</h3>
                      {related.price && (
                        <div className="flex items-center justify-between mt-2">
                          <p className="text-indigo-600 font-bold">${related.price.toLocaleString()}</p>
                          <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                            <ChevronRight className="w-3 h-3 text-indigo-600 group-hover:text-white transition-colors" />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* CTA Section */}
      <div className="container-custom py-16">
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 lg:p-12 text-center text-white">
          <Package className="w-12 h-12 mx-auto mb-4 opacity-80" />
          <h2 className="text-2xl lg:text-3xl font-bold mb-3">Questions about this product?</h2>
          <p className="text-indigo-100 mb-6 max-w-lg mx-auto">
            Our team of experts is here to help you make the right choice.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/contact" 
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-indigo-600 rounded-xl font-semibold hover:shadow-xl transition-all transform hover:-translate-y-0.5"
            >
              Contact Support
              <ChevronRight className="w-4 h-4" />
            </Link>
            <Link 
              href="/categories" 
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-500 text-white rounded-xl font-semibold hover:bg-indigo-400 transition-all"
            >
              Browse More Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}