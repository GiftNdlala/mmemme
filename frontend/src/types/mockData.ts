// Mock data types for demo purposes
export interface MockCategory {
  id: string;
  name: string;
  description?: string;
  created_at: string;
}

export interface MockProduct {
  id: string;
  name: string;
  description?: string;
  category?: MockCategory;
  images: string[];
  available_colors: string[];
  available_sizes: string[];
  regular_price: number;
  sale_price?: number;
  is_active: boolean;
  is_featured: boolean;
  stock_quantity: number;
  created_at: string;
}

export interface MockOrderItem {
  id: string;
  product_id: string;
  product_name: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  selected_color?: string;
  selected_size?: string;
}

export interface MockOrder {
  id: string;
  order_id: string;
  order_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone?: string;
  shipping_address: string;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'in_production' | 'ready';
  total_amount: number;
  currency: string;
  payment_status: 'pending' | 'completed' | 'failed' | 'paid';
  payment_method: 'card' | 'bank_transfer' | 'mobile_money';
  created_at: string;
  updated_at: string;
  items: MockOrderItem[];
  order_items: MockOrderItem[];
}

export interface MockTransaction {
  id: string;
  order_id: string;
  customer_name: string;
  customer_email: string;
  amount: number;
  currency: string;
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  payment_method: 'card' | 'bank_transfer' | 'mobile_money';
  gateway_reference?: string;
  yoco_transaction_id?: string;
  created_at: string;
  completed_at?: string;
  order: MockOrder;
}
