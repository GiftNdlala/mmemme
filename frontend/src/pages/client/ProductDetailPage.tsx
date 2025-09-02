import React, { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

type Product = {
  id: number;
  name: string;
  price: number;
  images: string[];
  description: string;
  category: string;
  sizes: string[];
};

const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Handmade Summer Dress',
    price: 89.99,
    images: [
      'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=1200&h=1500&fit=crop',
      'https://images.unsplash.com/photo-1520975930390-2afad51f06b6?w=1200&h=1500&fit=crop',
      'https://images.unsplash.com/photo-1531844251246-9a1bfaae09fc?w=1200&h=1500&fit=crop'
    ],
    description: 'A breezy, handcrafted dress perfect for warm days. Made from ethically sourced fabrics and designed for comfort and style.',
    category: 'Dresses',
    sizes: ['XS', 'S', 'M', 'L', 'XL']
  },
  {
    id: 2,
    name: 'Artisan Blouse',
    price: 64.99,
    images: [
      'https://images.unsplash.com/photo-1564257631407-3deb5f3cce38?w=1200&h=1500&fit=crop',
      'https://images.unsplash.com/photo-1543076447-215ad9ba6923?w=1200&h=1500&fit=crop'
    ],
    description: 'A soft artisan blouse with elegant details. Ideal for both casual and semi-formal looks.',
    category: 'Tops',
    sizes: ['S', 'M', 'L']
  }
];

const ProductDetailPage: React.FC = () => {
  const { id } = useParams();
  const product = useMemo(() => MOCK_PRODUCTS.find(p => String(p.id) === id), [id]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);

  if (!product) {
  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg py-20">
        <div className="max-w-3xl mx-auto px-4">
          <p className="text-center text-muted">Product not found.</p>
          <div className="text-center mt-6">
            <Link to="/shop" className="btn-outline">Back to Shop</Link>
          </div>
        </div>
      </div>
    );
  }

  const activeImage = product.images[activeIndex] ?? product.images[0];

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Gallery */}
          <div>
            <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-900">
              <img src={activeImage} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="mt-4 grid grid-cols-5 gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`aspect-square overflow-hidden rounded-xl border ${activeIndex === idx ? 'border-primary-500' : 'border-transparent'}`}
                >
                  <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-light-text dark:text-dark-text mb-3">{product.name}</h1>
            <p className="text-primary-600 dark:text-primary-400 text-2xl font-semibold mb-6">${'{'}product.price.toFixed(2){'}'}</p>
            <p className="text-muted mb-8 max-w-prose">{product.description}</p>

            <div className="space-y-6">
              {/* Size */}
              <div>
                <label className="block text-sm font-medium mb-2 text-light-text dark:text-dark-text">Size</label>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map(s => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className={`px-3 py-2 rounded-md border ${selectedSize === s ? 'bg-primary-600 text-white border-primary-600' : 'border-gray-300 dark:border-gray-700 text-light-text dark:text-dark-text'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-sm font-medium mb-2 text-light-text dark:text-dark-text">Quantity</label>
                <div className="inline-flex items-center rounded-md border border-gray-300 dark:border-gray-700">
                  <button className="px-3 py-2" onClick={() => setQuantity(q => Math.max(1, q - 1))}>-</button>
                  <span className="px-4 py-2 min-w-[3rem] text-center">{quantity}</span>
                  <button className="px-3 py-2" onClick={() => setQuantity(q => q + 1)}>+</button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  className="btn-primary px-6 py-3"
                  onClick={() => alert(`Added ${quantity} × ${product.name}${selectedSize ? ` (Size ${selectedSize})` : ''} to cart`)}
                  disabled={!selectedSize}
                  title={!selectedSize ? 'Select a size first' : undefined}
                >
                  Add to Cart
                </button>
                <Link to="/cart" className="btn-outline px-6 py-3">Go to Cart</Link>
              </div>

              {/* Meta */}
              <div className="pt-4 text-sm text-muted">
                <p>Category: {product.category}</p>
                <p>SKU: MM-{product.id.toString().padStart(5, '0')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related products (mock) */}
        <div className="mt-16">
          <h2 className="text-2xl font-semibold text-light-text dark:text-dark-text mb-6">You may also like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MOCK_PRODUCTS.filter(p => p.id !== product.id && p.category === product.category).slice(0, 4).map(r => (
              <div key={r.id} className="product-card group">
                <div className="relative overflow-hidden rounded-t-xl">
                  <img src={r.images[0]} alt={r.name} className="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold mb-2 text-light-text dark:text-dark-text group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">{r.name}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-primary-600 dark:text-primary-400 font-bold">${'{'}r.price.toFixed(2){'}'}</span>
                    <Link to={`/product/${'{'}r.id{'}'}`} className="btn-outline text-sm px-3 py-2">View</Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;
