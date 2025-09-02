import { MockCategory, MockProduct, MockOrder, MockTransaction } from '../types/mockData';

// Mock Categories
export const mockCategories: MockCategory[] = [
  {
    id: '1',
    name: 'Electronics',
    description: 'Latest electronic devices and gadgets',
    created_at: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    name: 'Fashion',
    description: 'Trendy clothing and accessories',
    created_at: '2024-01-15T10:00:00Z'
  },
  {
    id: '3',
    name: 'Home & Garden',
    description: 'Everything for your home and garden',
    created_at: '2024-01-15T10:00:00Z'
  },
  {
    id: '4',
    name: 'Sports',
    description: 'Sports equipment and activewear',
    created_at: '2024-01-15T10:00:00Z'
  }
];

// Mock Products
export const mockProducts: MockProduct[] = [
  {
    id: '1',
    name: 'Wireless Bluetooth Headphones',
    description: 'High-quality wireless headphones with noise cancellation',
    category: mockCategories[0],
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=400&fit=crop'
    ],
    available_colors: ['Black', 'White', 'Blue'],
    available_sizes: ['One Size'],
    regular_price: 199.99,
    sale_price: 149.99,
    is_active: true,
    is_featured: true,
    stock_quantity: 50,
    created_at: '2024-01-15T10:00:00Z'
  },
  {
    id: '2',
    name: 'Smart Fitness Watch',
    description: 'Advanced fitness tracking with heart rate monitor',
    category: mockCategories[3],
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop',
      'https://images.unsplash.com/photo-1544117519-31a4b719223d?w=400&h=400&fit=crop'
    ],
    available_colors: ['Black', 'Silver'],
    available_sizes: ['One Size'],
    regular_price: 299.99,
    is_active: true,
    is_featured: false,
    stock_quantity: 25,
    created_at: '2024-01-15T10:00:00Z'
  },
  {
    id: '3',
    name: 'Organic Cotton T-Shirt',
    description: 'Comfortable and eco-friendly cotton t-shirt',
    category: mockCategories[1],
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop'
    ],
    available_colors: ['White', 'Black', 'Gray', 'Navy'],
    available_sizes: ['S', 'M', 'L', 'XL'],
    regular_price: 29.99,
    sale_price: 24.99,
    is_active: true,
    is_featured: true,
    stock_quantity: 100,
    created_at: '2024-01-15T10:00:00Z'
  },
  {
    id: '4',
    name: 'Wireless Charger',
    description: 'Fast wireless charging pad for smartphones and other devices',
    category: mockCategories[1],
    images: ['/images/wireless-charger-1.jpg', '/images/wireless-charger-2.jpg'],
    available_colors: ['White', 'Black'],
    available_sizes: ['One Size'],
    regular_price: 89.99,
    is_active: true,
    is_featured: false,
    stock_quantity: 25,
    created_at: '2024-01-16T09:00:00Z'
  }
];

// Mock Orders
export const mockOrders: MockOrder[] = [
  {
    id: '1',
    order_id: 'ORD-001',
    order_number: 'ORD-001',
    customer_name: 'John Doe',
    customer_email: 'john.doe@example.com',
    customer_phone: '+1234567890',
    shipping_address: '123 Main St, City, State 12345',
    status: 'ready',
    total_amount: 179.98,
    currency: 'USD',
    payment_status: 'paid',
    payment_method: 'card',
    created_at: '2024-01-20T14:30:00Z',
    updated_at: '2024-01-20T15:00:00Z',
    items: [
      {
        id: '1',
        product_id: '1',
        product_name: 'Wireless Bluetooth Headphones',
        quantity: 1,
        unit_price: 149.99,
        total_price: 149.99,
        selected_color: 'Black',
        selected_size: 'One Size'
      },
      {
        id: '2',
        product_id: '3',
        product_name: 'Organic Cotton T-Shirt',
        quantity: 1,
        unit_price: 29.99,
        total_price: 29.99,
        selected_color: 'White',
        selected_size: 'M'
      }
    ],
    order_items: [
      {
        id: '1',
        product_id: '1',
        product_name: 'Wireless Bluetooth Headphones',
        quantity: 1,
        unit_price: 149.99,
        total_price: 149.99,
        selected_color: 'Black',
        selected_size: 'One Size'
      },
      {
        id: '2',
        product_id: '3',
        product_name: 'Organic Cotton T-Shirt',
        quantity: 1,
        unit_price: 29.99,
        total_price: 29.99,
        selected_color: 'White',
        selected_size: 'M'
      }
    ]
  },
  {
    id: '2',
    order_id: 'ORD-002',
    order_number: 'ORD-002',
    customer_name: 'Jane Smith',
    customer_email: 'jane.smith@example.com',
    customer_phone: '+1987654321',
    shipping_address: '456 Oak Ave, Town, State 54321',
    status: 'in_production',
    total_amount: 299.99,
    currency: 'USD',
    payment_status: 'paid',
    payment_method: 'card',
    created_at: '2024-01-19T09:15:00Z',
    updated_at: '2024-01-20T11:00:00Z',
    items: [
      {
        id: '3',
        product_id: '2',
        product_name: 'Smart Fitness Watch',
        quantity: 1,
        unit_price: 299.99,
        total_price: 299.99,
        selected_color: 'Black',
        selected_size: 'One Size'
      }
    ],
    order_items: [
      {
        id: '3',
        product_id: '2',
        product_name: 'Smart Fitness Watch',
        quantity: 1,
        unit_price: 299.99,
        total_price: 299.99,
        selected_color: 'Black',
        selected_size: 'One Size'
      }
    ]
  },
  {
    id: '3',
    order_id: 'ORD-003',
    order_number: 'ORD-003',
    customer_name: 'Bob Johnson',
    customer_email: 'bob.johnson@example.com',
    customer_phone: '+1555123456',
    shipping_address: '789 Pine St, Village, State 67890',
    status: 'pending',
    total_amount: 89.99,
    currency: 'USD',
    payment_status: 'pending',
    payment_method: 'card',
    created_at: '2024-01-21T10:00:00Z',
    updated_at: '2024-01-21T10:00:00Z',
    items: [
      {
        id: '4',
        product_id: '4',
        product_name: 'Wireless Charger',
        quantity: 1,
        unit_price: 89.99,
        total_price: 89.99,
        selected_color: 'White',
        selected_size: 'One Size'
      }
    ],
    order_items: [
      {
        id: '4',
        product_id: '4',
        product_name: 'Wireless Charger',
        quantity: 1,
        unit_price: 89.99,
        total_price: 89.99,
        selected_color: 'White',
        selected_size: 'One Size'
      }
    ]
  }
];

// Mock Transactions
export const mockTransactions: MockTransaction[] = [
  {
    id: '1',
    order_id: 'ORD-001',
    customer_name: 'John Doe',
    customer_email: 'john.doe@example.com',
    amount: 179.98,
    currency: 'USD',
    status: 'completed',
    payment_method: 'card',
    gateway_reference: 'TXN-123456',
    yoco_transaction_id: 'YCO-789012',
    created_at: '2024-01-20T14:30:00Z',
    completed_at: '2024-01-20T14:32:00Z',
    order: mockOrders[0]
  },
  {
    id: '2',
    order_id: 'ORD-002',
    customer_name: 'Jane Smith',
    customer_email: 'jane.smith@example.com',
    amount: 299.99,
    currency: 'USD',
    status: 'completed',
    payment_method: 'card',
    gateway_reference: 'TXN-123457',
    yoco_transaction_id: 'YCO-789013',
    created_at: '2024-01-19T09:15:00Z',
    completed_at: '2024-01-19T09:17:00Z',
    order: mockOrders[1]
  },
  {
    id: '3',
    order_id: 'ORD-003',
    customer_name: 'Bob Johnson',
    customer_email: 'bob.johnson@example.com',
    amount: 89.99,
    currency: 'USD',
    status: 'pending',
    payment_method: 'card',
    gateway_reference: 'TXN-123458',
    yoco_transaction_id: 'YCO-789014',
    created_at: '2024-01-21T10:00:00Z',
    order: mockOrders[2]
  }
];
