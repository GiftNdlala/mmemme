import { USE_REAL_API, realCategoriesApi, realProductsApi, realOrdersApi, realTransactionsApi } from './api';
import { categoriesApi as mockCategoriesApi, productsApi as mockProductsApi, ordersApi as mockOrdersApi, transactionsApi as mockTransactionsApi } from './mockApi';

export const categoriesApi = USE_REAL_API ? realCategoriesApi : mockCategoriesApi;
export const productsApi = USE_REAL_API ? realProductsApi : mockProductsApi;
export const ordersApi = USE_REAL_API ? realOrdersApi : mockOrdersApi;
export const transactionsApi = USE_REAL_API ? realTransactionsApi : mockTransactionsApi;
