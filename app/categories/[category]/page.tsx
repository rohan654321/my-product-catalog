'use client';

import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import productsData from '@/data/products.json';
import { ArrowLeft, Search, Star, ShoppingBag, Filter, X } from 'lucide-react';

export default function CategoryDetailPage() {
  const params = useParams();
  const categoryName = decodeURIComponent(params.category as string);
  const [searchQuery, setSearchQuery] = useState('');
  // Fix: Remove unused filter state
  // const [selectedFilter, setSelectedFilter] = useState('all');

  const products = productsData.products;
  
  // Find products in this category
  const categoryProducts = products.filter(
    product => product.category.toLowerCase() === categoryName.toLowerCase()
  );

  // If no products found, show 404
  if (categoryProducts.length === 0) {
    notFound();
  }

  // Get category info
  const categoryInfo = {
    name: categoryName,
    count: categoryProducts.length,
    image: categoryProducts[0]?.image || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=400&fit=crop'
  };

  // Filter products by search
  const filteredProducts = categoryProducts.filter(product => {
    const matchesSearch = product.itemname.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.itemprops.some(prop => prop.value.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Banner */}
      <section className="relative h-64 lg:h-80 overflow-hidden">
        <Image 
          src={categoryInfo.image}
          alt={categoryInfo.name}
          width={1200}
          height={400}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-50 to-transparent" />
        
        <div className="container-custom relative h-full flex flex-col justify-center">
          <Link 
            href="/categories" 
            className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 transition-colors group w-fit"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm font-medium">Back to Categories</span>
          </Link>
          
          <h1 className="text-4xl lg:text-5xl font-bold text-white mb-3">
            {categoryInfo.name}
          </h1>
          <p className="text-white/80 text-lg max-w-2xl">
            {/* Fix: Escape quotes using &quot; */}
            Explore our premium collection of {categoryInfo.name.toLowerCase()} products. 
            {categoryInfo.count} amazing {categoryInfo.count === 1 ? 'product' : 'products'} available.
          </p>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="container-custom py-4">
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder={`Search in ${categoryInfo.name}...`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 border border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Filter className="w-4 h-4" />
              <span>{filteredProducts.length} products found</span>
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="container-custom py-12">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-100 rounded-full mb-6">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-500 mb-6">
              {/* Fix: Escape quotes */}
              No products match &quot;{searchQuery}&quot; in {categoryInfo.name}
            </p>
            <button
              onClick={() => setSearchQuery('')}
              className="px-6 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
            >
              Clear search
            </button>
          </div>
        ) : (
          <>
            {/* Results count */}
            <div className="mb-6 text-sm text-gray-500">
              Showing {filteredProducts.length} of {categoryProducts.length} products
            </div>
            
            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {/* Fix: Remove unused idx parameter */}
              {filteredProducts.map((product) => (
                <Link href={`/product/${product.id}`} key={product.id}>
                  <div className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
                    {/* Image */}
                    <div className="relative h-56 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                      <Image
                        src={product.image}
                        alt={product.itemname}
                        width={400}
                        height={300}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      {product.price && (
                        <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-lg shadow-lg">
                          <span className="text-lg font-bold text-indigo-600">${product.price}</span>
                        </div>
                      )}
                      {product.rating && (
                        <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1">
                          <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                          <span className="text-xs font-bold text-gray-900">{product.rating}</span>
                        </div>
                      )}
                    </div>
                    
                    {/* Content */}
                    <div className="p-5">
                      <div className="text-xs font-semibold text-indigo-600 mb-1 uppercase tracking-wide">
                        {product.category}
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-indigo-600 transition-colors">
                        {product.itemname}
                      </h3>
                      
                      {/* Specs preview */}
                      <div className="space-y-1.5 mb-3">
                        {product.itemprops.slice(0, 2).map((prop, propIdx) => (
                          <div key={propIdx} className="flex justify-between text-xs">
                            <span className="text-gray-500">{prop.label}:</span>
                            <span className="text-gray-700 font-medium truncate ml-2 max-w-[60%]">
                              {prop.value}
                            </span>
                          </div>
                        ))}
                        {product.itemprops.length > 2 && (
                          <p className="text-[11px] text-indigo-500 font-medium mt-1">
                            +{product.itemprops.length - 2} more specs
                          </p>
                        )}
                      </div>
                      
                      {/* Action */}
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                        <div className="flex items-center gap-1 text-indigo-600 font-semibold text-sm">
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>View Details</span>
                        </div>
                        <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center group-hover:bg-indigo-600 transition-colors">
                          <ArrowLeft className="w-3 h-3 text-indigo-600 group-hover:text-white rotate-180 transition-colors" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </section>

      {/* Related Categories Recommendation */}
      <section className="bg-gray-50 py-12 mt-8">
        <div className="container-custom">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Browse Other Categories</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {products
              .reduce((acc, product) => {
                if (!acc.includes(product.category) && product.category !== categoryInfo.name) {
                  acc.push(product.category);
                }
                return acc;
              }, [] as string[])
              .slice(0, 4)
              .map(cat => (
                <Link
                  key={cat}
                  href={`/categories/${cat.toLowerCase()}`}
                  className="group p-4 bg-white rounded-xl text-center hover:shadow-lg transition-all hover:-translate-y-1"
                >
                  <div className="text-indigo-600 font-semibold group-hover:text-indigo-700">
                    {cat}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {products.filter(p => p.category === cat).length} products
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}