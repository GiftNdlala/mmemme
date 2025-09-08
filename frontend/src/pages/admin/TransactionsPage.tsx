import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  CashIcon, 
  CheckCircleIcon,
  XCircleIcon,
  ClockIcon,
  EyeIcon
} from '@heroicons/react/outline';
import TransactionDetailModal from '../../components/admin/TransactionDetailModal';
import SideNav from '../../components/admin/SideNav';
import { transactionsApi } from '../../services';
import { MockTransaction as Transaction } from '../../types/mockData';
// When using real API, you may want to define a real Transaction type.

const TransactionsPage: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true); // used in header loader state
  const [error, setError] = useState<string | null>(null); // used in error handling
  const [selectedTransaction, setSelectedTransaction] = useState<any>(null);
  const [showTransactionModal, setShowTransactionModal] = useState(false);

  // Load transactions from mock API
  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const transactionsData = await transactionsApi.getAll();
      setTransactions(transactionsData);
    } catch (err) {
      console.error('Error loading transactions:', err);
      setError('Failed to load transactions. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Transform mock Transaction to TransactionDetailModal format
  const transformTransactionForModal = (mockTransaction: Transaction) => {
    return {
      id: mockTransaction.id,
      orderNumber: mockTransaction.order_id,
      customerName: mockTransaction.customer_name || 'Unknown',
      customerEmail: mockTransaction.customer_email || 'Unknown',
      amount: mockTransaction.amount,
      currency: mockTransaction.currency,
      status: mockTransaction.status as 'completed' | 'pending' | 'failed' | 'refunded',
      paymentMethod: (mockTransaction.payment_method || 'card') as 'card' | 'bank_transfer' | 'mobile_money',
      gatewayReference: mockTransaction.gateway_reference || '',
      yocoTransactionId: mockTransaction.yoco_transaction_id || '',
      createdAt: mockTransaction.created_at,
      completedAt: mockTransaction.completed_at,
      order: {
        id: mockTransaction.order_id,
        status: 'unknown', // We don't have order status in the transaction
        items: [] // We don't have order items in the transaction
      }
    };
  };

  // openTransactionModal removed

  const getStatusIcon = (status: Transaction['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon className="w-5 h-5 text-green-600" />;
      case 'pending':
        return <ClockIcon className="w-5 h-5 text-yellow-600" />;
      case 'failed':
        return <XCircleIcon className="w-5 h-5 text-red-600" />;
      case 'refunded':
        return <XCircleIcon className="w-5 h-5 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: Transaction['status']) => {
    const baseClasses = "px-3 py-1 rounded-full text-xs font-medium";
    switch (status) {
      case 'completed':
        return `${baseClasses} bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200`;
      case 'pending':
        return `${baseClasses} bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200`;
      case 'failed':
        return `${baseClasses} bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200`;
      case 'refunded':
        return `${baseClasses} bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200`;
    }
  };

  const getPaymentMethodIcon = (method: Transaction['payment_method']) => {
    switch (method) {
      case 'card':
        return <CashIcon className="w-4 h-4 text-blue-600" />;
      case 'bank_transfer':
        return <CashIcon className="w-4 h-4 text-green-600" />;
      case 'mobile_money':
        return <CashIcon className="w-4 h-4 text-purple-600" />;
      default:
        return <CashIcon className="w-4 h-4 text-gray-600" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTotalRevenue = () => {
    return transactions
      .filter(t => t.status === 'completed')
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const getPendingAmount = () => {
    return transactions
      .filter(t => t.status === 'pending')
      .reduce((sum, t) => sum + t.amount, 0);
  };

  const getFailedAmount = () => {
    return transactions
      .filter(t => t.status === 'failed')
      .reduce((sum, t) => sum + t.amount, 0);
  };

  return (
    <>
      <SideNav />
      <div className="min-h-screen bg-light-bg dark:bg-dark-bg py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-display font-bold text-light-text dark:text-dark-text">
              Transaction History
            </h1>
            <p className="text-muted mt-2">
              View all payment transactions from Yoco payment gateway
            </p>
          </div>
          <Link to="/admin/dashboard" className="btn-outline">
            Back to Dashboard
          </Link>
        </div>

        {/* Financial Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">Total Revenue</p>
                <p className="text-2xl font-bold text-green-600">
                  R {getTotalRevenue().toFixed(2)}
                </p>
              </div>
              <CheckCircleIcon className="w-10 h-10 text-green-600" />
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">Pending Payments</p>
                <p className="text-2xl font-bold text-yellow-600">
                  R {getPendingAmount().toFixed(2)}
                </p>
              </div>
              <ClockIcon className="w-10 h-10 text-yellow-600" />
            </div>
          </div>

          <div className="card p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted">Failed Transactions</p>
                <p className="text-2xl font-bold text-red-600">
                  R {getFailedAmount().toFixed(2)}
                </p>
              </div>
              <XCircleIcon className="w-10 h-10 text-red-600" />
            </div>
          </div>
        </div>

        {/* Transactions Table */}
        <div className="card">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-light-border dark:divide-dark-border">
              <thead className="bg-light-surface dark:bg-dark-surface">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                    Transaction
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                    Amount
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                    Payment Method
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-light-card dark:bg-dark-card divide-y divide-light-border dark:divide-dark-border">
                {transactions.map((transaction) => (
                  <tr key={transaction.id} className="hover:bg-light-surface dark:hover:bg-dark-surface">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                          <CashIcon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-light-text dark:text-dark-text">
                            {transaction.order_id}
                          </div>
                          <div className="text-sm text-muted">
                            {transaction.yoco_transaction_id}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="text-sm font-medium text-light-text dark:text-dark-text">
                          {transaction.customer_name}
                        </div>
                        <div className="text-sm text-muted">
                          {transaction.customer_email}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-light-text dark:text-dark-text">
                      <div className="font-medium">
                        R {transaction.amount.toFixed(2)}
                      </div>
                      <div className="text-xs text-muted">
                        {transaction.currency}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        {getStatusIcon(transaction.status)}
                        <span className={getStatusBadge(transaction.status)}>
                          {transaction.status}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center space-x-2">
                        {getPaymentMethodIcon(transaction.payment_method)}
                        <span className="text-sm text-light-text dark:text-dark-text capitalize">
                          {transaction.payment_method?.replace('_', ' ') || 'Unknown'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted">
                      {formatDate(transaction.created_at)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => {
                          setSelectedTransaction(transaction);
                          setShowTransactionModal(true);
                        }}
                        className="btn-outline btn-sm"
                      >
                        <EyeIcon className="w-4 h-4 mr-1" />
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Transaction Detail Modal */}
        {showTransactionModal && selectedTransaction && (
          <TransactionDetailModal
            transaction={selectedTransaction}
            onClose={() => {
              setShowTransactionModal(false);
              setSelectedTransaction(null);
            }}
          />
        )}
      </div>
    </div>
    </>
  );
};

export default TransactionsPage;
