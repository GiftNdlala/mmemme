
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, ShoppingBagIcon, StarIcon } from '@heroicons/react/outline';
import { useTheme } from '../../contexts/ThemeContext';
import logoLight from '../../assets/branding/main-logo-full-light.png';
import logoDark from '../../assets/branding/logo-full-universal-dark.jpg';

const HomePage: React.FC = () => {
  const { isDark } = useTheme();
  const logoSrc = isDark ? logoDark : logoLight;

  // Mock data for demonstration
  const featuredProducts = [
    {
      id: 1,
      name: 'Handmade Summer Dress',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&h=500&fit=crop',
      category: 'Dresses'
    },
    {
      id: 2,
      name: 'Artisan Blouse',
      price: 64.99,
      image: 'https://images.unsplash.com/photo-1564257631407-3deb5f3cce38?w=400&h=500&fit=crop',
      category: 'Tops'
    },
    {
      id: 3,
      name: 'Custom Skirt',
      price: 74.99,
      image: 'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?w=400&h=500&fit=crop',
      category: 'Skirts'
    },
    {
      id: 4,
      name: 'Handcrafted Jacket',
      price: 129.99,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop',
      category: 'Outerwear'
    }
  ];

  const categories = [
    { name: 'Dresses', icon: '👗', count: 24, color: 'from-pink-400 to-rose-500' },
    { name: 'Tops', icon: '👚', count: 18, color: 'from-blue-400 to-cyan-500' },
    { name: 'Skirts', icon: '👘', count: 15, color: 'from-purple-400 to-violet-500' },
    { name: 'Outerwear', icon: '🧥', count: 12, color: 'from-orange-400 to-amber-500' },
    { name: 'Custom Orders', icon: '✨', count: 8, color: 'from-emerald-400 to-teal-500' },
    { name: 'Accessories', icon: '👜', count: 20, color: 'from-indigo-400 to-blue-500' }
  ];

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg">
      {/* Hero Section */}
      <section className="relative bg-white dark:bg-black py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Side - Text Content */}
            <div className="text-left">
            <h1 className="text-4xl md:text-6xl font-display font-bold text-light-text dark:text-dark-text mb-6">
              Handcrafted Fashion
              <span className="block text-primary-600 dark:text-primary-400">
                for the Modern Woman
              </span>
            </h1>
              <p className="text-xl text-muted max-w-2xl mb-8">
              Discover our curated collection of handmade clothing pieces that celebrate individuality, 
              craftsmanship, and sustainable fashion.
            </p>
              <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/shop" className="btn-primary text-lg px-8 py-4">
                <ShoppingBagIcon className="w-5 h-5 mr-2" />
                Shop Now
              </Link>
              <Link to="/about" className="btn-outline text-lg px-8 py-4">
                Learn More
                <ArrowRightIcon className="w-4 h-4 ml-2" />
              </Link>
              </div>
            </div>
            
            {/* Right Side - Logo */}
            <div className="flex justify-center lg:justify-end">
              <img src={logoSrc} alt="MMEMME" className="h-96 w-auto object-contain opacity-70 dark:opacity-80" />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 section-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-light-text dark:text-dark-text mb-4">
              Shop by Category
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Explore our carefully curated categories, each offering unique handmade pieces 
              that tell their own story.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category, index) => (
              <Link
                key={index}
                to={`/categories/${category.name.toLowerCase().replace(' ', '-')}`}
                className="group text-center"
              >
                <div className={`w-full aspect-square rounded-2xl bg-gradient-to-br ${category.color} p-6 flex flex-col items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300`}>
                  <span className="text-4xl mb-2">{category.icon}</span>
                </div>
                <h3 className="font-semibold text-light-text dark:text-dark-text mb-1">
                  {category.name}
                </h3>
                <p className="text-sm text-muted">
                  {category.count} items
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-light-text dark:text-dark-text mb-4">
              Featured Products
            </h2>
            <p className="text-lg text-muted max-w-2xl mx-auto">
              Our most popular and trending pieces, carefully selected for their quality and style.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="product-card group">
                <div className="relative overflow-hidden rounded-t-xl">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-primary-500 text-white text-xs font-medium px-2 py-1 rounded-full">
                      {product.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-semibold text-light-text dark:text-dark-text mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-200">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                      ${product.price}
                    </span>
                    <div className="flex items-center text-yellow-400">
                      <StarIcon className="w-4 h-4 fill-current" />
                      <StarIcon className="w-4 h-4 fill-current" />
                      <StarIcon className="w-4 h-4 fill-current" />
                      <StarIcon className="w-4 h-4 fill-current" />
                      <StarIcon className="w-4 h-4 fill-current" />
                    </div>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <button
                      className="btn-primary flex-1 py-3"
                      onClick={() => alert(`Added 1 × ${product.name} to cart`)}
                    >
                      Add to Cart
                    </button>
                    <Link
                      to={`/product/${product.id}`}
                      className="btn-outline flex-1 py-3 text-center"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/shop" className="btn-outline text-lg px-8 py-4">
              View All Products
              <ArrowRightIcon className="w-4 h-4 ml-2" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 section-bg">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-light-text dark:text-dark-text mb-6">
            Ready to Transform Your Wardrobe?
          </h2>
          <p className="text-lg text-muted mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have discovered the beauty of 
            handmade, sustainable fashion that's made just for you.
          </p>
          <Link to="/shop" className="btn-primary text-lg px-8 py-4">
            Start Shopping Today
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
