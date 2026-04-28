'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image'; // Add this import
import productsData from '@/data/products.json';
import { Search, Filter, X, ChevronRight, Sparkles, TrendingUp, Star } from 'lucide-react';

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const products = productsData.products;

  // Get unique categories with counts
  const categories = useMemo(() => {
    const cats = new Map<string, number>();
    products.forEach(p => {
      cats.set(p.category, (cats.get(p.category) || 0) + 1);
    });
    return [{ name: 'all', count: products.length }, ...Array.from(cats.entries()).map(([name, count]) => ({ name, count }))];
  }, [products]);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch = product.itemname.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.itemprops.some(prop => prop.value.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  // Group by category for display
  const groupedProducts = useMemo(() => {
    const groups: Record<string, typeof products> = {};
    filteredProducts.forEach(product => {
      if (!groups[product.category]) {
        groups[product.category] = [];
      }
      groups[product.category].push(product);
    });
    return groups;
  }, [filteredProducts]);

  // Featured products (first 3)
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-50">
      {/* Hero Section with gradient */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white">
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
        
        <div className="container-custom relative py-16 lg:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-semibold">Discover Amazing Products</span>
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
              Curated Collection of
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-pink-200">
                Premium Goods
              </span>
            </h1>
            <p className="text-lg lg:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Explore our handpicked selection of high-quality products across electronics, audio, home goods, and more.
            </p>
            
            {/* Search Bar - Hero */}
            <div className="max-w-2xl mx-auto">
              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
                <input
                  type="text"
                  placeholder="Search products by name, category, or specs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-12 py-4 bg-white text-gray-900 rounded-2xl shadow-xl focus:ring-2 focus:ring-indigo-500 focus:outline-none text-lg"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-5 h-5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="container-custom py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Featured Picks</h2>
            <p className="text-gray-500 mt-1">Most loved by our community</p>
          </div>
          <div className="flex items-center gap-2 text-indigo-600">
            <TrendingUp className="w-5 h-5" />
            <span className="text-sm font-semibold">Trending now</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Fix: Remove unused idx parameter */}
          {featuredProducts.map((product) => (
            <Link href={`/product/${product.id}`} key={product.id}>
              <div className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <div className="relative h-64 overflow-hidden">
                  {/* Fix: Replace img with Image component */}
                  <Image 
                    src={product.image} 
                    alt={product.itemname}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
                    🔥 Featured
                  </div>
                  {product.rating && (
                    <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                      <span className="text-xs font-bold text-gray-900">{product.rating}</span>
                    </div>
                  )}
                </div>
                <div className="p-5">
                  <div className="text-xs text-indigo-600 font-semibold mb-1">{product.category}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                    {product.itemname}
                  </h3>
                  {product.price && (
                    <div className="text-2xl font-bold text-indigo-600 mt-2">
                      ${product.price}
                    </div>
                  )}
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
                    <span className="text-sm font-medium text-gray-600">View details</span>
                    <ChevronRight className="w-4 h-4 text-indigo-600 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Category Filters - Sticky & Modern */}
      <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`px-5 py-2.5 rounded-full font-semibold transition-all duration-300 whitespace-nowrap ${
                    selectedCategory === cat.name
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30 scale-105'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
                  }`}
                >
                  {cat.name === 'all' ? 'All Products' : cat.name}
                  <span className={`ml-2 text-xs px-2 py-0.5 rounded-full ${
                    selectedCategory === cat.name ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {cat.count}
                  </span>
                </button>
              ))}
            </div>
            
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-300 hover:border-indigo-500 hover:text-indigo-600 transition-all md:hidden"
            >
              <Filter className="w-4 h-4" />
              <span className="text-sm font-medium">Filter</span>
            </button>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <section className="container-custom py-12">
        {Object.keys(groupedProducts).length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-100 rounded-full mb-6">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No products found</h3>
            {/* Fix: Escape apostrophe in "you're" */}
            <p className="text-gray-500">Try adjusting your search or filter to find what you&apos;re looking for.</p>
            <button
              onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
              className="mt-6 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          Object.entries(groupedProducts).map(([category, items]) => (
            <div key={category} className="mb-16 last:mb-0">
              <div className="flex items-baseline justify-between mb-6 pb-2 border-b-2 border-gray-200">
                <div>
                  <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 flex items-center gap-2">
                    {category}
                    <span className="text-sm bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-medium">
                      {items.length} items
                    </span>
                  </h2>
                  <p className="text-gray-500 text-sm mt-1">Discover the best in {category}</p>
                </div>
                <div className="hidden lg:block w-24 h-0.5 bg-gradient-to-r from-indigo-500 to-transparent" />
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
                {/* Fix: Remove unused idx parameter */}
                {items.map((item) => (
                  <Link href={`/product/${item.id}`} key={item.id}>
                    <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 hover:border-indigo-200 border border-transparent">
                      {/* Image Container */}
                      <div className="relative h-56 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                        {/* Fix: Replace img with Image component */}
                        <Image
                          src={item.image}
                          alt={item.itemname}
                          width={400}
                          height={300}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        />
                        {!item.inStock && (
                          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                            <span className="px-4 py-2 bg-red-600 text-white rounded-lg font-bold text-sm">Out of Stock</span>
                          </div>
                        )}
                        {item.price && (
                          <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-lg shadow-lg">
                            <span className="text-lg font-bold text-indigo-600">${item.price}</span>
                          </div>
                        )}
                      </div>
                      
                      {/* Content */}
                      <div className="p-5">
                        <div className="text-xs font-semibold text-indigo-600 mb-1 uppercase tracking-wide">
                          {item.category}
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                          {item.itemname}
                        </h3>
                        
                        {/* Specs preview */}
                        <div className="space-y-1.5 mb-3">
                          {item.itemprops.slice(0, 2).map((prop, propIdx) => (
                            <div key={propIdx} className="flex justify-between text-xs">
                              <span className="text-gray-500">{prop.label}:</span>
                              <span className="text-gray-700 font-medium truncate ml-2 max-w-[60%]">
                                {prop.value}
                              </span>
                            </div>
                          ))}
                          {item.itemprops.length > 2 && (
                            <p className="text-[11px] text-indigo-500 font-medium mt-1">
                              +{item.itemprops.length - 2} more specifications
                            </p>
                          )}
                        </div>
                        
                        {/* Rating and action */}
                        <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                          {item.rating ? (
                            <div className="flex items-center gap-1">
                              <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                              <span className="text-sm font-semibold text-gray-700">{item.rating}</span>
                            </div>
                          ) : (
                            <div />
                          )}
                          <button className="text-sm font-semibold text-indigo-600 group-hover:gap-2 transition-all flex items-center gap-1">
                            Explore
                            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ))
        )}
      </section>
      
      {/* Newsletter CTA */}
      <section className="bg-gradient-to-r from-indigo-900 to-purple-900 py-16 mt-12">
        <div className="container-custom text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">Never Miss a Deal</h2>
          <p className="text-indigo-200 mb-8 max-w-lg mx-auto">
            Subscribe to our newsletter and get 10% off your first purchase + exclusive offers.
          </p>
          <div className="flex max-w-md mx-auto gap-3 flex-col sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-xl text-gray-900 focus:ring-2 focus:ring-indigo-500 outline-none"
            />
            <button className="px-6 py-3 bg-white text-indigo-900 font-bold rounded-xl hover:bg-gray-100 transition-all shadow-lg">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}