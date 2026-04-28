import { Product, CategoryGroup } from '@/types/product';

export const groupItemsByCategory = (products: Product[]): CategoryGroup[] => {
  const grouped = products.reduce((acc, product) => {
    const category = product.category;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(product);
    return acc;
  }, {} as Record<string, Product[]>);

  return Object.entries(grouped)
    .map(([name, items]) => ({
      name,
      items,
      count: items.length
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
};

export const filterProducts = (
  products: Product[],
  searchQuery: string,
  selectedCategory: string | null
): Product[] => {
  let filtered = [...products];

  if (selectedCategory) {
    filtered = filtered.filter(p => p.category === selectedCategory);
  }

  if (searchQuery.trim()) {
    const query = searchQuery.toLowerCase();
    filtered = filtered.filter(p =>
      p.itemname.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.itemprops.some(prop =>
        prop.label.toLowerCase().includes(query) ||
        prop.value.toLowerCase().includes(query)
      )
    );
  }

  return filtered;
};

export const getAllCategories = (products: Product[]): string[] => {
  const categories = new Set(products.map(p => p.category));
  return Array.from(categories).sort();
};