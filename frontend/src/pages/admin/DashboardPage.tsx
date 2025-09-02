import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ShoppingBagIcon, 
  CashIcon,
  CubeIcon,
  UsersIcon,
  ChartBarIcon
} from '@heroicons/react/outline';
import SideNav from '../../components/admin/SideNav';

const DashboardPage: React.FC = () => {
  return (
    <>
      <SideNav />
      <div className="min-h-screen bg-light-bg dark:bg-dark-bg py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-display font-bold text-light-text dark:text-dark-text">Admin Dashboard</h1>
          <Link to="/" className="btn-outline">Go to Storefront</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">Orders Today</p>
                <p className="text-2xl font-bold text-light-text dark:text-dark-text">12</p>
              </div>
              <ShoppingBagIcon className="w-10 h-10 text-primary-600" />
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">Revenue</p>
                <p className="text-2xl font-bold text-light-text dark:text-dark-text">R 5,420</p>
              </div>
              <CashIcon className="w-10 h-10 text-secondary-600" />
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">Visitors</p>
                <p className="text-2xl font-bold text-light-text dark:text-dark-text">384</p>
              </div>
              <UsersIcon className="w-10 h-10 text-primary-600" />
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">Conversion</p>
                <p className="text-2xl font-bold text-light-text dark:text-dark-text">2.8%</p>
              </div>
              <ChartBarIcon className="w-10 h-10 text-secondary-600" />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-10">
          <h2 className="text-xl font-semibold text-light-text dark:text-dark-text mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Link to="/admin/products" className="card p-6 hover:shadow-lg transition-shadow cursor-pointer group">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-primary-100 dark:bg-primary-900 rounded-lg group-hover:bg-primary-200 dark:group-hover:bg-primary-800 transition-colors">
                  <CubeIcon className="w-8 h-8 text-primary-600 dark:text-primary-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-light-text dark:text-dark-text">Product Management</h3>
                  <p className="text-muted text-sm">Manage categories and products</p>
                </div>
              </div>
            </Link>

            <Link to="/admin/orders" className="card p-6 hover:shadow-lg transition-shadow cursor-pointer group">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-secondary-100 dark:bg-secondary-900 rounded-lg group-hover:bg-secondary-200 dark:group-hover:bg-secondary-800 transition-colors">
                  <ShoppingBagIcon className="w-8 h-8 text-secondary-600 dark:text-secondary-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-light-text dark:text-dark-text">Order Management</h3>
                  <p className="text-muted text-sm">View and manage orders</p>
                </div>
              </div>
            </Link>

            <Link to="/admin/transactions" className="card p-6 hover:shadow-lg transition-shadow cursor-pointer group">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-yellow-100 dark:bg-yellow-900 rounded-lg group-hover:bg-yellow-200 dark:group-hover:bg-yellow-800 transition-colors">
                  <CashIcon className="w-8 h-8 text-yellow-600 dark:text-yellow-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-light-text dark:text-dark-text">Transactions</h3>
                  <p className="text-muted text-sm">View payment history from Yoco</p>
                </div>
              </div>
            </Link>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="card p-6 lg:col-span-2">
            <h2 className="text-lg font-semibold text-light-text dark:text-dark-text mb-4">Recent Orders</h2>
            <div className="text-muted">Table placeholder...</div>
          </div>
          <div className="card p-6">
            <h2 className="text-lg font-semibold text-light-text dark:text-dark-text mb-4">Updates</h2>
            <div className="space-y-3 text-muted">
              <p>Welcome to the admin dashboard. This is a placeholder.</p>
              <p>Integrate charts and tables later.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default DashboardPage;
