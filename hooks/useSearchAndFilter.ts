'use client';

import { useState, useMemo } from 'react';
import { Product, FilterOptions } from '@/types/product';
import { filterProducts } from '@/utils/helpers';

export const useSearchAndFilter = (products: Product[]) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    return filterProducts(products, searchQuery, selectedCategory);
  }, [products, searchQuery, selectedCategory]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory(null);
  };

  return {
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    filteredProducts,
    clearFilters,
  };
};