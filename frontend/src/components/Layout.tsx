import React from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';
import { ShoppingBagIcon, UserIcon } from '@heroicons/react/outline';
import { useTheme } from '../contexts/ThemeContext';
import logoLight from '../assets/branding/main-logo-full-light.png';
import logoDark from '../assets/branding/logo-full-universal-dark.jpg';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { isDark } = useTheme();
  const logoSrc = isDark ? logoDark : logoLight;

  return (
    <div className="min-h-screen bg-light-bg dark:bg-dark-bg transition-colors duration-300">
      {/* Header */}
      <header className="bg-light-card dark:bg-dark-card border-b border-light-border dark:border-dark-border sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-3">
              <img src={logoSrc} alt="MMEMME" className="h-12 w-auto object-contain" />
              <span className="text-xl font-display font-bold text-light-text dark:text-dark-text">
                MMEMME
              </span>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/" className="nav-link font-medium">
                Home
              </Link>
              <Link to="/shop" className="nav-link font-medium">
                Shop
              </Link>
              <Link to="/categories" className="nav-link font-medium">
                Categories
              </Link>
              <Link to="/about" className="nav-link font-medium">
                About
              </Link>
              <Link to="/contact" className="nav-link font-medium">
                Contact
              </Link>
            </nav>

            {/* Right side actions */}
            <div className="flex items-center space-x-4">
              {/* Theme Toggle */}
              <ThemeToggle />
              
              {/* Cart */}
              <Link to="/cart" className="relative p-2 text-light-textSecondary dark:text-dark-textSecondary hover:text-light-text dark:hover:text-dark-text transition-colors duration-200">
                <ShoppingBagIcon className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 bg-primary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  0
                </span>
              </Link>
              
              {/* Admin Access */}
              <Link to="/admin/login" className="px-3 py-1.5 text-sm font-medium text-primary-600 hover:text-primary-700 border border-primary-600 hover:border-primary-700 rounded-md transition-colors duration-200">
                Admin
              </Link>
              
              {/* User Account */}
              <Link to="/account" className="p-2 text-light-textSecondary dark:text-dark-textSecondary hover:text-light-text dark:hover:text-dark-text transition-colors duration-200">
                <UserIcon className="w-6 h-6" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Floating Cart Button */}
      <Link
        to="/cart"
        aria-label="Open cart"
        className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50"
      >
        <div className="relative rounded-full p-4 md:p-5 bg-primary-600 text-white shadow-lg shadow-primary-600/30 hover:bg-primary-700 transition-colors">
          <ShoppingBagIcon className="w-6 h-6 md:w-7 md:h-7" />
          <span className="absolute -top-1 -right-1 bg-white text-primary-700 text-xs font-semibold rounded-full w-5 h-5 flex items-center justify-center">
            0
          </span>
        </div>
      </Link>

      {/* Footer */}
      <footer className="bg-light-surface dark:bg-dark-surface border-t border-light-border dark:border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <img src={logoSrc} alt="MMEMME" className="h-12 w-auto object-contain" />
                <span className="text-xl font-display font-bold text-light-text dark:text-dark-text">
                  MMEMME
                </span>
              </div>
              <p className="text-muted max-w-md">
                Discover our curated collection of handmade fashion pieces that celebrate individuality and craftsmanship.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-light-text dark:text-dark-text mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li><Link to="/shop" className="text-muted hover:text-light-text dark:hover:text-dark-text transition-colors duration-200">Shop</Link></li>
                <li><Link to="/categories" className="text-muted hover:text-light-text dark:hover:text-dark-text transition-colors duration-200">Categories</Link></li>
                <li><Link to="/about" className="text-muted hover:text-light-text dark:hover:text-dark-text transition-colors duration-200">About</Link></li>
                <li><Link to="/contact" className="text-muted hover:text-light-text dark:hover:text-dark-text transition-colors duration-200">Contact</Link></li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="font-semibold text-light-text dark:text-dark-text mb-4">Support</h3>
              <ul className="space-y-2">
                <li><Link to="/shipping" className="text-muted hover:text-light-text dark:hover:text-dark-text transition-colors duration-200">Shipping Info</Link></li>
                <li><Link to="/returns" className="text-muted hover:text-light-text dark:hover:text-dark-text transition-colors duration-200">Returns</Link></li>
                <li><Link to="/size-guide" className="text-muted hover:text-light-text dark:hover:text-dark-text transition-colors duration-200">Size Guide</Link></li>
                <li><Link to="/faq" className="text-muted hover:text-light-text dark:hover:text-dark-text transition-colors duration-200">FAQ</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-light-border dark:border-dark-border mt-8 pt-8 text-center">
            <p className="text-muted">
              © 2024 MMEMME. All rights reserved. Handcrafted with ❤️
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
