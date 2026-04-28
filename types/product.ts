export interface ItemProp {
  label: string;
  value: string;
}

// types/product.ts
export interface ProductProp {
  label: string;
  value: string;
}

export interface Product {
  id: number;
  itemname: string;
  category: string;
  image: string;
  itemprops: ProductProp[];
  description?: string;
  price?: number;
  rating?: number;
  inStock?: boolean;
}

export interface CategoryGroup {
  name: string;
  items: Product[];
  count: number;
}

export type FilterOptions = {
  searchQuery: string;
  selectedCategory: string | null;
};