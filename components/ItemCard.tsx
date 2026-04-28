'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/types/product';
import { ArrowRight } from 'lucide-react';

interface ItemCardProps {
  item: Product;
}

export default function ItemCard({ item }: ItemCardProps) {
  return (
    <Link href={`/item/${item.id}`}>
      <div className="group relative bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 card-hover">
        {/* Image Container with Zoom Effect */}
        <div className="relative h-64 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
          <Image
            src={item.image}
            alt={item.itemname}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          {/* Category Badge */}
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-gray-900 shadow-lg">
            {item.category}
          </div>
        </div>

        {/* Card Content */}
        <div className="p-5">
          <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-primary-600 transition-colors">
            {item.itemname}
          </h3>
          
          {/* Preview Properties (First 2) */}
          <div className="space-y-1 mb-4">
            {item.itemprops.slice(0, 2).map((prop, idx) => (
              <div key={idx} className="flex justify-between text-sm">
                <span className="text-gray-500">{prop.label}:</span>
                <span className="text-gray-700 font-medium truncate ml-2">
                  {prop.value}
                </span>
              </div>
            ))}
            {item.itemprops.length > 2 && (
              <p className="text-xs text-primary-500 mt-1">
                +{item.itemprops.length - 2} more specs
              </p>
            )}
          </div>

          {/* View Details Button */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
            <span className="text-sm font-semibold text-primary-600 group-hover:text-primary-700 transition-colors">
              View Details
            </span>
            <ArrowRight className="w-4 h-4 text-primary-600 group-hover:translate-x-1 transition-transform duration-200" />
          </div>
        </div>
      </div>
    </Link>
  );
}