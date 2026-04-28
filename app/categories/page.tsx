'use client';

import Link from 'next/link';
import Image from 'next/image';
import productsData from '@/data/products.json';
import { Package, ArrowRight, Cpu, Headphones, Home, Watch, Laptop, Smartphone, LucideIcon } from 'lucide-react';

// Fix: Replace 'any' with proper LucideIcon type
const categoryIcons: Record<string, LucideIcon> = {
  'Electronics': Cpu,
  'Audio': Headphones,
  'Home': Home,
  'Wearables': Watch,
  'Lighting': Laptop,
  'Accessories': Smartphone,
};

export default function CategoriesPage() {
  const products = productsData.products;
  const categories = products.reduce((acc, product) => {
    if (!acc[product.category]) {
      acc[product.category] = { name: product.category, count: 0, products: [] };
    }
    acc[product.category].count++;
    acc[product.category].products.push(product);
    return acc;
  }, {} as Record<string, { name: string; count: number; products: typeof products }>);

  const categoryList = Object.values(categories);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white py-16">
        <div className="container-custom relative text-center">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">Browse Categories</h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Explore our diverse range of products across different categories
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categoryList.map((category) => {
            const Icon = categoryIcons[category.name] || Package;
            const firstProduct = category.products[0];
            
            return (
              <Link
                key={category.name}
                href={`/categories/${category.name.toLowerCase()}`}
                className="group"
              >
                <div className="relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 overflow-hidden">
                  {/* Preview Image */}
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={firstProduct?.image || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&h=300&fit=crop'}
                      alt={category.name}
                      width={500}
                      height={300}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <div className="inline-flex p-2 bg-white/20 backdrop-blur-sm rounded-xl">
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
                      {category.name}
                    </h2>
                    <p className="text-gray-500 mb-4">
                      {category.count} {category.count === 1 ? 'product' : 'products'}
                    </p>
                    <div className="flex items-center gap-2 text-indigo-600 font-semibold group-hover:gap-3 transition-all">
                      <span>Browse Category</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}