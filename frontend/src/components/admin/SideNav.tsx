import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ChevronRightIcon, ChevronLeftIcon, LogoutIcon } from '@heroicons/react/outline';
import { useAuth } from '../../contexts/MockAuthContext';

interface NavItem {
  path: string;
  label: string;
}

const navItems: NavItem[] = [
  { path: '/admin/dashboard', label: 'Dashboard' },
  { path: '/admin/products', label: 'Products' },
  { path: '/admin/orders', label: 'Orders' },
  { path: '/admin/transactions', label: 'Transactions' }
];

const SideNav: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const toggleNav = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = async () => {
    await logout();
    navigate('/admin/login');
  };

  return (
    <div className="fixed top-4 left-4 z-30">
      {/* Toggle Button */}
      <button
        onClick={toggleNav}
        className="absolute -right-3 top-1/2 transform -translate-y-1/2 bg-light-card dark:bg-dark-card rounded-full shadow-lg border border-light-border dark:border-dark-border p-1 hover:bg-light-surface dark:hover:bg-dark-surface transition-colors"
      >
        {isOpen ? (
          <ChevronLeftIcon className="w-4 h-4 text-light-text dark:text-dark-text" />
        ) : (
          <ChevronRightIcon className="w-4 h-4 text-light-text dark:text-dark-text" />
        )}
      </button>

      {/* Navigation Panel */}
      <div className={`
        bg-light-card dark:bg-dark-card rounded-lg shadow-lg border border-light-border dark:border-dark-border p-1.5 transition-all duration-300 ease-in-out
        ${isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2 pointer-events-none'}
      `}>
        <nav className="space-y-0.5">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`
                  block px-3 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap
                  ${isActive 
                    ? 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300' 
                    : 'text-light-text dark:text-dark-text hover:bg-light-surface dark:hover:bg-dark-surface'
                  }
                `}
              >
                {item.label}
              </Link>
            );
          })}
          
          {/* User Info */}
          {user && (
            <div className="px-3 py-2 border-t border-light-border dark:border-dark-border mt-2">
              <p className="text-xs text-muted truncate">
                {user.email}
              </p>
            </div>
          )}
          
          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="w-full text-left px-3 py-2 text-xs font-medium rounded transition-colors text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
          >
            <LogoutIcon className="w-3 h-3 inline mr-1" />
            Logout
          </button>
        </nav>
      </div>
    </div>
  );
};

export default SideNav;
