'use client';

import { Product } from '@/types/product';
import ItemCard from './ItemCard';

interface CategorySectionProps {
  categoryName: string;
  items: Product[];
}

export default function CategorySection({ categoryName, items }: CategorySectionProps) {
  if (items.length === 0) return null;

  return (
    <section className="mb-16 animate-fade-in">
      {/* Category Header */}
      <div className="flex items-baseline justify-between mb-6 pb-2 border-b-2 border-gray-200">
        <div>
          <h2 className="section-title">
            {categoryName}
          </h2>
          <p className="text-gray-500 mt-1 text-sm">
            {items.length} {items.length === 1 ? 'product' : 'products'} available
          </p>
        </div>
        <div className="hidden sm:block w-20 h-0.5 bg-gradient-to-r from-primary-500 to-transparent" />
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((item) => (
          <div key={item.id} className="animate-slide-up" style={{ animationDelay: `${(item.id % 5) * 100}ms` }}>
            <ItemCard item={item} />
          </div>
        ))}
      </div>
    </section>
  );
}