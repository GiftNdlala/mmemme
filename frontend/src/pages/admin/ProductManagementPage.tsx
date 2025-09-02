import React, { useState, useEffect } from 'react';
import { 
  PlusIcon, 
  PencilIcon, 
  TrashIcon, 
  FolderIcon,
  CubeIcon
} from '@heroicons/react/outline';
import CategoryModal from '../../components/admin/CategoryModal';
import ProductModal from '../../components/admin/ProductModal';
import SideNav from '../../components/admin/SideNav';
import { categoriesApi, productsApi } from '../../services/mockApi';
import { MockCategory as Category, MockProduct as Product } from '../../types/mockData';

// Import the ProductModal's Product interface
interface ModalProduct {
  id: string;
  name: string;
  category: string;
  description: string;
  images: string[];
  colors: string[];
  prices: {
    regular: number;
    sale?: number;
  };
  sizes: string[];
  isActive: boolean;
  isFeatured: boolean;
  stockQuantity: number;
  createdAt: string;
}

const ProductManagementPage: React.FC = () => {
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingItem, setEditingItem] = useState<Category | Product | ModalProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

      // Real data from mock API
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);

      // Load data from mock API
  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Load categories and products in parallel
      const [categoriesData, productsData] = await Promise.all([
        categoriesApi.getAll(),
        productsApi.getAll()
      ]);
      
      setCategories(categoriesData);
      setProducts(productsData);
    } catch (err) {
      console.error('Error loading data:', err);
      setError('Failed to load data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this category? All products in this category will be affected.')) {
      try {
        await categoriesApi.delete(id);
        setCategories(categories.filter(cat => cat.id !== id));
        // Also remove products from this category
        setProducts(products.filter(prod => prod.category?.id !== id));
      } catch (err) {
        console.error('Error deleting category:', err);
        alert('Failed to delete category. Please try again.');
      }
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await productsApi.delete(id);
        setProducts(products.filter(prod => prod.id !== id));
      } catch (err) {
        console.error('Error deleting product:', err);
        alert('Failed to delete product. Please try again.');
      }
    }
  };

  const handleCreateCategory = async (categoryData: Omit<Category, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const newCategory = await categoriesApi.create(categoryData);
      setCategories([...categories, newCategory]);
      setShowCategoryModal(false);
      setEditingItem(null);
    } catch (err) {
      console.error('Error creating category:', err);
      alert('Failed to create category. Please try again.');
    }
  };

  const handleUpdateCategory = async (id: string, updates: Partial<Category>) => {
    try {
      const updatedCategory = await categoriesApi.update(id, updates);
      setCategories(categories.map(cat => cat.id === id ? updatedCategory : cat));
      setShowCategoryModal(false);
      setEditingItem(null);
    } catch (err) {
      console.error('Error updating category:', err);
      alert('Failed to update category. Please try again.');
    }
  };

  const handleCreateProduct = async (productData: Omit<Product, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const newProduct = await productsApi.create(productData);
      setProducts([...products, newProduct]);
      setShowProductModal(false);
      setEditingItem(null);
    } catch (err) {
      console.error('Error creating product:', err);
      alert('Failed to create product. Please try again.');
    }
  };

  const handleUpdateProduct = async (id: string, updates: Partial<Product>) => {
    try {
      const updatedProduct = await productsApi.update(id, updates);
      setProducts(products.map(prod => prod.id === id ? updatedProduct : prod));
      setShowProductModal(false);
      setEditingItem(null);
    } catch (err) {
      console.error('Error updating product:', err);
      alert('Failed to update product. Please try again.');
    }
  };

  const openCategoryModal = (category?: Category) => {
    setEditingItem(category || null);
    setShowCategoryModal(true);
  };

  // Transform Supabase Product to ProductModal Product format
  const transformProductForModal = (supabaseProduct: Product) => {
    return {
      id: supabaseProduct.id,
      name: supabaseProduct.name,
      category: supabaseProduct.category?.name || '',
      description: supabaseProduct.description || '',
      images: supabaseProduct.images,
      colors: supabaseProduct.available_colors,
      prices: {
        regular: supabaseProduct.regular_price,
        sale: supabaseProduct.sale_price
      },
      sizes: supabaseProduct.available_sizes,
      isActive: supabaseProduct.is_active,
      isFeatured: supabaseProduct.is_featured,
      stockQuantity: supabaseProduct.stock_quantity,
      createdAt: supabaseProduct.created_at
    };
  };

  const openProductModal = (product?: Product) => {
    setEditingItem(product ? transformProductForModal(product) : null);
    setShowProductModal(true);
  };

  if (loading) {
    return (
      <>
        <SideNav />
        <div className="flex-1 p-8">
          <div className="flex items-center justify-center h-64">
            <div className="text-lg">Loading...</div>
          </div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <SideNav />
        <div className="flex-1 p-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="text-red-800">{error}</div>
            <button 
              onClick={loadData}
              className="mt-2 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            >
              Retry
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <SideNav />
      <div className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Product Management</h1>
          <p className="text-gray-600">Manage your products and categories</p>
        </div>

        {/* Categories Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <FolderIcon className="w-6 h-6 text-blue-600 mr-3" />
                <h2 className="text-xl font-semibold text-gray-900">Categories</h2>
                <span className="ml-3 px-2 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                  {categories.length}
                </span>
              </div>
              <button
                onClick={() => openCategoryModal()}
                className="btn-primary flex items-center"
              >
                <PlusIcon className="w-4 h-4 mr-2" />
                Add Category
              </button>
            </div>
          </div>
          
          <div className="p-6">
            {categories.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No categories found. Create your first category to get started.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {categories.map((category) => (
                  <div key={category.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-gray-900">{category.name}</h3>
                      <div className="flex space-x-2">
                        <button
                          onClick={() => openCategoryModal(category)}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <PencilIcon className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteCategory(category.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <TrashIcon className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{category.description}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <span>{/* count unknown in MockCategory */}Products</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Products Section */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <CubeIcon className="w-6 h-6 text-green-600 mr-3" />
                <h2 className="text-xl font-semibold text-gray-900">Products</h2>
                <span className="ml-3 px-2 py-1 bg-green-100 text-green-800 text-sm rounded-full">
                  {products.length}
                </span>
              </div>
              <button
                onClick={() => openProductModal()}
                className="btn-primary flex items-center"
              >
                <PlusIcon className="w-4 h-4 mr-2" />
                Add Product
              </button>
            </div>
          </div>
          
          <div className="p-6">
            {products.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                No products found. Create your first product to get started.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Product
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Category
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Price
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Stock
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {products.map((product) => (
                      <tr key={product.id}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            <div className="h-10 w-10 flex-shrink-0">
                              <img 
                                className="h-10 w-10 rounded-lg object-cover" 
                                src={product.images[0] || '/placeholder.png'} 
                                alt={product.name}
                              />
                            </div>
                            <div className="ml-4">
                              <div className="text-sm font-medium text-gray-900">{product.name}</div>
                              <div className="text-sm text-gray-500">&nbsp;</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {product.category?.name || 'Uncategorized'}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          R {product.regular_price}
                          {product.sale_price && (
                            <span className="ml-2 text-red-600">R {product.sale_price}</span>
                          )}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {product.stock_quantity}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            product.is_active 
                              ? 'bg-green-100 text-green-800' 
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {product.is_active ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <button
                              onClick={() => openProductModal(product)}
                              className="text-blue-600 hover:text-blue-900"
                            >
                              <PencilIcon className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleDeleteProduct(product.id)}
                              className="text-red-600 hover:text-red-900"
                            >
                              <TrashIcon className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Modals */}
        {showCategoryModal && (
          <CategoryModal
            onClose={() => {
              setShowCategoryModal(false);
              setEditingItem(null);
            }}
            category={editingItem as Category}
            onSave={editingItem ? 
              (data) => handleUpdateCategory(editingItem.id, data) :
              handleCreateCategory
            }
          />
        )}

        {showProductModal && (
          <ProductModal
            onClose={() => {
              setShowProductModal(false);
              setEditingItem(null);
            }}
            product={editingItem as ModalProduct}
            categories={categories}
            onSave={editingItem ? 
              (data) => {
                // Transform ModalProduct back to Supabase Product format
                const supabaseProduct = {
                  id: editingItem.id,
                  name: data.name,
                  description: data.description,
                  regular_price: data.prices.regular,
                  sale_price: data.prices.sale,
                  stock_quantity: data.stockQuantity,
                  is_active: data.isActive,
                  is_featured: data.isFeatured,
                  available_colors: data.colors,
                  available_sizes: data.sizes,
                  images: data.images
                };
                handleUpdateProduct(editingItem.id, supabaseProduct);
              } :
              (data) => {
                // Transform ModalProduct to Supabase Product format for creation
                const supabaseProduct = {
                  name: data.name,
                  slug: data.name.toLowerCase().replace(/\s+/g, '-'),
                  description: data.description,
                  short_description: data.description.substring(0, 300),
                  regular_price: data.prices.regular,
                  sale_price: data.prices.sale,
                  stock_quantity: data.stockQuantity,
                  is_active: data.isActive,
                  is_featured: data.isFeatured,
                  is_custom_order: false,
                  requires_measurements: false,
                  available_colors: data.colors,
                  available_sizes: data.sizes,
                  images: data.images,
                  thumbnail_url: data.images[0] || '',
                  view_count: 0,
                  rating_average: 0,
                  rating_count: 0
                };
                handleCreateProduct(supabaseProduct);
              }
            }
          />
        )}
      </div>
    </>
  );
};

export default ProductManagementPage;
