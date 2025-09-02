import { mockCategories, mockProducts, mockOrders, mockTransactions } from '../data/mockData';
import { MockCategory, MockProduct, MockOrder, MockTransaction } from '../types/mockData';

// Simulate API delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Mock Categories API
export const categoriesApi = {
  getAll: async (): Promise<MockCategory[]> => {
    await delay(300);
    return [...mockCategories];
  },

  create: async (categoryData: Omit<MockCategory, 'id' | 'created_at'>): Promise<MockCategory> => {
    await delay(500);
    const newCategory: MockCategory = {
      ...categoryData,
      id: Date.now().toString(),
      created_at: new Date().toISOString()
    };
    mockCategories.push(newCategory);
    return newCategory;
  },

  update: async (id: string, updates: Partial<MockCategory>): Promise<MockCategory> => {
    await delay(400);
    const index = mockCategories.findIndex(cat => cat.id === id);
    if (index === -1) throw new Error('Category not found');
    
    mockCategories[index] = { ...mockCategories[index], ...updates };
    return mockCategories[index];
  },

  delete: async (id: string): Promise<void> => {
    await delay(300);
    const index = mockCategories.findIndex(cat => cat.id === id);
    if (index === -1) throw new Error('Category not found');
    
    mockCategories.splice(index, 1);
  }
};

// Mock Products API
export const productsApi = {
  getAll: async (): Promise<MockProduct[]> => {
    await delay(400);
    return [...mockProducts];
  },

  create: async (productData: Omit<MockProduct, 'id' | 'created_at'>): Promise<MockProduct> => {
    await delay(600);
    const newProduct: MockProduct = {
      ...productData,
      id: Date.now().toString(),
      created_at: new Date().toISOString()
    };
    mockProducts.push(newProduct);
    return newProduct;
  },

  update: async (id: string, updates: Partial<MockProduct>): Promise<MockProduct> => {
    await delay(500);
    const index = mockProducts.findIndex(prod => prod.id === id);
    if (index === -1) throw new Error('Product not found');
    
    mockProducts[index] = { ...mockProducts[index], ...updates };
    return mockProducts[index];
  },

  delete: async (id: string): Promise<void> => {
    await delay(300);
    const index = mockProducts.findIndex(prod => prod.id === id);
    if (index === -1) throw new Error('Product not found');
    
    mockProducts.splice(index, 1);
  }
};

// Mock Orders API
export const ordersApi = {
  getAll: async (): Promise<MockOrder[]> => {
    await delay(500);
    return [...mockOrders];
  },

  updateStatus: async (orderId: string, newStatus: MockOrder['status']): Promise<MockOrder> => {
    await delay(400);
    const order = mockOrders.find(o => o.id === orderId);
    if (!order) throw new Error('Order not found');
    
    order.status = newStatus;
    order.updated_at = new Date().toISOString();
    return order;
  }
};

// Mock Transactions API
export const transactionsApi = {
  getAll: async (): Promise<MockTransaction[]> => {
    await delay(400);
    return [...mockTransactions];
  }
};
