import React from 'react';
import { XIcon, CheckCircleIcon, XCircleIcon, ClockIcon, CashIcon } from '@heroicons/react/outline';

interface Transaction {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  amount: number;
  currency: string;
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  paymentMethod: 'card' | 'bank_transfer' | 'mobile_money';
  gatewayReference: string;
  yocoTransactionId: string;
  createdAt: string;
  completedAt?: string;
  order: {
    id: string;
    status: string;
    items: Array<{
      productName: string;
      quantity: number;
      color?: string;
      size?: string;
    }>;
  };
}

interface TransactionDetailModalProps {
  transaction: Transaction;
  onClose: () => void;
}

const TransactionDetailModal: React.FC<TransactionDetailModalProps> = ({ transaction, onClose }) => {
  const getStatusIcon = (status: Transaction['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon className="w-6 h-6 text-green-600" />;
      case 'pending':
        return <ClockIcon className="w-6 h-6 text-yellow-600" />;
      case 'failed':
        return <XCircleIcon className="w-6 h-6 text-red-600" />;
      case 'refunded':
        return <XCircleIcon className="w-6 h-6 text-gray-600" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: Transaction['status']) => {
    const baseClasses = "px-3 py-1 rounded-full text-sm font-medium";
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

  const getPaymentMethodIcon = (method: Transaction['paymentMethod']) => {
    switch (method) {
      case 'card':
        return <CashIcon className="w-5 h-5 text-blue-600" />;
      case 'bank_transfer':
        return <CashIcon className="w-5 h-5 text-green-600" />;
      case 'mobile_money':
        return <CashIcon className="w-5 h-5 text-purple-600" />;
      default:
        return <CashIcon className="w-5 h-5 text-gray-600" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-light-card dark:bg-dark-card rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-light-border dark:border-dark-border">
          <div className="flex items-center space-x-3">
            <h2 className="text-xl font-semibold text-light-text dark:text-dark-text">
              Transaction Details
            </h2>
            <span className={getStatusBadge(transaction.status)}>
              {transaction.status}
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-muted hover:text-light-text dark:hover:text-dark-text transition-colors"
          >
            <XIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Transaction Information */}
        <div className="p-6 space-y-6">
          {/* Transaction Header */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-light-text dark:text-dark-text mb-3">
                Transaction Information
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Transaction ID:</span>
                  <span className="font-medium">{transaction.yocoTransactionId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Order Number:</span>
                  <span className="font-medium">{transaction.orderNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Gateway Reference:</span>
                  <span className="font-medium">{transaction.gatewayReference}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Date Created:</span>
                  <span>{formatDate(transaction.createdAt)}</span>
                </div>
                {transaction.completedAt && (
                  <div className="flex justify-between">
                    <span className="text-muted">Date Completed:</span>
                    <span>{formatDate(transaction.completedAt)}</span>
                  </div>
                )}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-light-text dark:text-dark-text mb-3">
                Payment Information
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Amount:</span>
                  <span className="font-medium text-lg">
                    R {transaction.amount.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Currency:</span>
                  <span>{transaction.currency}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Payment Method:</span>
                  <div className="flex items-center space-x-2">
                    {getPaymentMethodIcon(transaction.paymentMethod)}
                    <span className="capitalize">
                      {transaction.paymentMethod.replace('_', ' ')}
                    </span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Status:</span>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(transaction.status)}
                    <span className={getStatusBadge(transaction.status)}>
                      {transaction.status}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Customer Information */}
          <div>
            <h3 className="text-lg font-semibold text-light-text dark:text-dark-text mb-3">
              Customer Information
            </h3>
            <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted">Name:</span>
                  <span className="ml-2 font-medium">{transaction.customerName}</span>
                </div>
                <div>
                  <span className="text-muted">Email:</span>
                  <span className="ml-2">{transaction.customerEmail}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Order Information */}
          <div>
            <h3 className="text-lg font-semibold text-light-text dark:text-dark-text mb-3">
              Order Information
            </h3>
            <div className="bg-light-surface dark:bg-dark-surface rounded-lg p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm mb-4">
                <div>
                  <span className="text-muted">Order ID:</span>
                  <span className="ml-2 font-medium">{transaction.order.id}</span>
                </div>
                <div>
                  <span className="text-muted">Order Status:</span>
                  <span className="ml-2">{transaction.order.status}</span>
                </div>
              </div>
              
              <h4 className="font-medium text-light-text dark:text-dark-text mb-2">Order Items:</h4>
              <div className="space-y-2">
                {transaction.order.items.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm border-b border-light-border dark:border-dark-border pb-2 last:border-b-0">
                    <div>
                      <span className="font-medium">{item.productName}</span>
                      {item.color && item.size && (
                        <span className="text-muted ml-2">
                          ({item.color} / {item.size})
                        </span>
                      )}
                    </div>
                    <span className="text-muted">Qty: {item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Yoco Integration Info */}
          <div>
            <h3 className="text-lg font-semibold text-light-text dark:text-dark-text mb-3">
              Yoco Integration Details
            </h3>
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
              <div className="text-sm text-blue-800 dark:text-blue-200">
                <p className="mb-2">
                  <strong>Gateway Reference:</strong> {transaction.gatewayReference}
                </p>
                <p className="mb-2">
                  <strong>Yoco Transaction ID:</strong> {transaction.yocoTransactionId}
                </p>
                <p className="text-xs opacity-75">
                  This transaction was processed through the Yoco payment gateway. 
                  All payment details are securely handled by Yoco's systems.
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end pt-6 border-t border-light-border dark:border-dark-border">
            <button
              onClick={onClose}
              className="btn-outline"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionDetailModal;
