import React from 'react';
import { XIcon, CheckCircleIcon, ClockIcon, TruckIcon } from '@heroicons/react/outline';
import { MockOrder as Order, MockOrderItem as OrderItem } from '../../types/mockData';

// Map the database Order to the component's expected format
interface OrderDisplay {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  totalAmount: number;
  status: 'Paid' | 'InProduction' | 'Ready';
  itemCount: number;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
}


interface OrderDetailModalProps {
  order: Order;
  onClose: () => void;
  onStatusUpdate: (orderId: string, newStatus: OrderDisplay['status']) => void;
}

const OrderDetailModal: React.FC<OrderDetailModalProps> = ({ order, onClose, onStatusUpdate }) => {
  const mapStatus = (dbStatus: string): OrderDisplay['status'] => {
    switch (dbStatus.toLowerCase()) {
      case 'paid':
        return 'Paid';
      case 'in_production':
      case 'inproduction':
        return 'InProduction';
      case 'ready':
        return 'Ready';
      default:
        return 'Paid'; // Default fallback
    }
  };

  // Convert database Order to display format
  const orderDisplay: OrderDisplay = {
    id: order.id,
    orderNumber: order.order_number,
    customerName: order.customer_name || 'Unknown',
    customerEmail: order.customer_email || 'Unknown',
    totalAmount: order.total_amount,
    status: mapStatus(order.status),
    itemCount: order.order_items?.length || 0,
    createdAt: order.created_at,
    updatedAt: order.updated_at,
    items: order.order_items || []
  };

  const getStatusIcon = (status: OrderDisplay['status']) => {
    switch (status) {
      case 'Paid':
        return <CheckCircleIcon className="w-6 h-6 text-green-600" />;
      case 'InProduction':
        return <ClockIcon className="w-6 h-6 text-yellow-600" />;
      case 'Ready':
        return <TruckIcon className="w-6 h-6 text-blue-600" />;
      default:
        return null;
    }
  };

  const getStatusBadge = (status: OrderDisplay['status']) => {
    const baseClasses = "px-3 py-1 rounded-full text-sm font-medium";
    switch (status) {
      case 'Paid':
        return `${baseClasses} bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200`;
      case 'InProduction':
        return `${baseClasses} bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200`;
      case 'Ready':
        return `${baseClasses} bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200`;
      default:
        return `${baseClasses} bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200`;
    }
  };

  const getStatusOptions = (currentStatus: OrderDisplay['status']) => {
    switch (currentStatus) {
      case 'Paid':
        return ['InProduction'];
      case 'InProduction':
        return ['Ready'];
      case 'Ready':
        return []; // No further status changes
      default:
        return [];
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
              Order Details
            </h2>
            <span className={getStatusBadge(orderDisplay.status)}>
              {orderDisplay.status}
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-muted hover:text-light-text dark:hover:text-dark-text transition-colors"
          >
            <XIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Order Information */}
        <div className="p-6 space-y-6">
          {/* Order Header */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-light-text dark:text-dark-text mb-3">
                Order Information
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Order Number:</span>
                  <span className="font-medium">{orderDisplay.orderNumber}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Date Created:</span>
                  <span>{formatDate(orderDisplay.createdAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Last Updated:</span>
                  <span>{formatDate(orderDisplay.updatedAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Total Items:</span>
                  <span>{orderDisplay.itemCount}</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-light-text dark:text-dark-text mb-3">
                Customer Information
              </h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Name:</span>
                  <span className="font-medium">{orderDisplay.customerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Email:</span>
                  <span>{orderDisplay.customerEmail}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div>
            <h3 className="text-lg font-semibold text-light-text dark:text-dark-text mb-3">
              Order Items
            </h3>
            <div className="bg-light-surface dark:bg-dark-surface rounded-lg overflow-hidden">
              <table className="min-w-full divide-y divide-light-border dark:divide-dark-border">
                <thead className="bg-light-card dark:bg-dark-card">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                      Product
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                      Color/Size
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                      Quantity
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                      Unit Price
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-muted uppercase tracking-wider">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-light-border dark:divide-dark-border">
                  {orderDisplay.items.map((item) => (
                    <tr key={item.id}>
                      <td className="px-4 py-3 text-sm font-medium text-light-text dark:text-dark-text">
                        {item.product_name}
                      </td>
                      <td className="px-4 py-3 text-sm text-muted">
                        {item.selected_color && item.selected_size ? `${item.selected_color} / ${item.selected_size}` : 'N/A'}
                      </td>
                      <td className="px-4 py-3 text-sm text-light-text dark:text-dark-text">
                        {item.quantity}
                      </td>
                      <td className="px-4 py-3 text-sm text-light-text dark:text-dark-text">
                        R {item.unit_price.toFixed(2)}
                      </td>
                      <td className="px-4 py-3 text-sm font-medium text-light-text dark:text-dark-text">
                        R {item.total_price.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Total */}
          <div className="flex justify-end">
            <div className="text-right">
              <div className="text-lg font-semibold text-light-text dark:text-dark-text">
                                 Total: R {orderDisplay.totalAmount.toFixed(2)}
              </div>
            </div>
          </div>

          {/* Status Update */}
                     {getStatusOptions(orderDisplay.status).length > 0 && (
             <div className="border-t border-light-border dark:border-dark-border pt-6">
               <h3 className="text-lg font-semibold text-light-text dark:text-dark-text mb-3">
                 Update Order Status
               </h3>
               <div className="flex items-center space-x-4">
                 <span className="text-sm text-muted">Current Status:</span>
                 <div className="flex items-center space-x-2">
                   {getStatusIcon(orderDisplay.status)}
                   <span className={getStatusBadge(orderDisplay.status)}>
                     {orderDisplay.status}
                   </span>
                 </div>
                 <span className="text-sm text-muted">→</span>
                 <select
                                       onChange={(e) => {
                      if (e.target.value) {
                        onStatusUpdate(orderDisplay.id, e.target.value as OrderDisplay['status']);
                      }
                    }}
                   className="input-field"
                 >
                   <option value="">Select new status</option>
                   {getStatusOptions(orderDisplay.status).map((status) => (
                     <option key={status} value={status}>
                       {status}
                     </option>
                   ))}
                 </select>
               </div>
             </div>
           )}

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

export default OrderDetailModal;
