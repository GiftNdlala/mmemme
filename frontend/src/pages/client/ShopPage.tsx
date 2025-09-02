import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
};

const MOCK_PRODUCTS: Product[] = [
  { id: 1, name: 'Handmade Summer Dress', price: 89.99, image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=800&h=1000&fit=crop', category: 'Dresses' },
  { id: 2, name: 'Artisan Blouse', price: 64.99, image: 'https://images.unsplash.com/photo-1564257631407-3deb5f3cce38?w=800&h=1000&fit=crop', category: 'Tops' },
  { id: 3, name: 'Custom Skirt', price: 74.99, image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=800&h=1000&fit=crop', category: 'Skirts' },
  { id: 4, name: 'Handcrafted Jacket', price: 129.99, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&h=1000&fit=crop', category: 'Outerwear' },
  { id: 5, name: 'Evening Dress', price: 119.0, image: 'https://images.unsplash.com/photo-1520975930390-2afad51f06b6?w=800&h=1000&fit=crop', category: 'Dresses' },
  { id: 6, name: 'Casual Tee', price: 29.99, image: 'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=800&h=1000&fit=crop', category: 'Tops' },
  { id: 7, name: 'Midi Skirt', price: 54.0, image: 'https://images.unsplash.com/photo-1520975916090-310595a5d2d8?w=800&h=1000&fit=crop', category: 'Skirts' },
  { id: 8, name: 'Wool Coat', price: 189.99, image: 'https://images.unsplash.com/photo-1518546305927-5a555bb7020a?w=800&h=1000&fit=crop', category: 'Outerwear' },
  { id: 9, name: 'Silk Blouse', price: 79.99, image: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=800&h=1000&fit=crop', category: 'Tops' },
  { id: 10, name: 'Denim Skirt', price: 49.99, image: 'https://images.unsplash.com/photo-1516826957135-700dedea6981?w=800&h=1000&fit=crop', category: 'Skirts' },
  { id: 11, name: 'Rain Jacket', price: 139.99, image: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=800&h=1000&fit=crop', category: 'Outerwear' },
  { id: 12, name: 'Cocktail Dress', price: 149.99, image: 'https://images.unsplash.com/photo-1531844251246-9a1bfaae09fc?w=800&h=1000&fit=crop', category: 'Dresses' },
];

const ALL_CATEGORIES = ['All', 'Dresses', 'Tops', 'Skirts', 'Outerwear'];

const ShopPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState<'relevance' | 'price-asc' | 'price-desc'>('relevance');
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const filtered = useMemo(() => {
    let items = [...MOCK_PRODUCTS];
    if (category !== 'All') {
      items = items.filter(p => p.category === category);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(p => p.name.toLowerCase().includes(q));
    }
    if (sort === 'price-asc') items.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') items.sort((a, b) => b.price - a.price);
    return items;
  }, [search, category, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paged = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <h1 className="text-3xl md:text-4xl font-display font-bold text-light-text dark:text-dark-text">
          Shop
        </h1>
          <div className="w-full md:w-auto grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              value={search}
              onChange={(e) => { setPage(1); setSearch(e.target.value); }}
              placeholder="Search products..."
              className="input"
            />
            <select
              value={category}
              onChange={(e) => { setPage(1); setCategory(e.target.value); }}
              className="select"
            >
              {ALL_CATEGORIES.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as any)}
              className="select"
            >
              <option value="relevance">Sort: Relevance</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {filtered.length === 0 ? (
          <p className="text-muted text-center">No products found.</p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {paged.map(product => (
                <div key={product.id} className="product-card group">
                  <div className="relative overflow-hidden rounded-t-xl">
                    <img src={product.image} alt={product.name} className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute top-4 right-4">
                      <span className="bg-primary-500 text-white text-xs font-medium px-2 py-1 rounded-full">{product.category}</span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-light-text dark:text-dark-text mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                      {product.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-xl font-bold text-primary-600 dark:text-primary-400">${'{'}product.price{'}'}</span>
                      <div className="flex items-center gap-2">
                        <button
                          className="btn-primary text-sm px-3 py-2"
                          onClick={() => alert(`Added 1 × ${'{'}product.name{'}'} to cart`)}
                        >
                          Add to Cart
                        </button>
                        <Link to={`/product/${'{'}product.id{'}'}`} className="btn-outline text-sm px-3 py-2">View</Link>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-center gap-2 mt-10">
              <button
                className="btn-outline px-4 py-2"
                disabled={currentPage === 1}
                onClick={() => setPage(p => Math.max(1, p - 1))}
              >
                Previous
              </button>
              <span className="text-sm text-muted">Page {currentPage} of {totalPages}</span>
              <button
                className="btn-outline px-4 py-2"
                disabled={currentPage === totalPages}
                onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ShopPage;
