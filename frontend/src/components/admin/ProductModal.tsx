import React, { useState, useEffect } from 'react';
import { XIcon, PlusIcon, TrashIcon } from '@heroicons/react/outline';
import { MockCategory as Category } from '../../types/mockData';


interface Product {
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

interface ProductModalProps {
  product?: Product | null;
  categories: Category[];
  onClose: () => void;
  onSave: (productData: Omit<Product, 'id' | 'createdAt'>) => void;
}

const ProductModal: React.FC<ProductModalProps> = ({ product, categories, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    images: [''],
    colors: [''],
    prices: {
      regular: 0,
      sale: 0
    },
    sizes: [''],
    isActive: true,
    isFeatured: false,
    stockQuantity: 0
  });
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        category: product.category,
        description: product.description,
        images: product.images.length > 0 ? product.images : [''],
        colors: product.colors.length > 0 ? product.colors : [''],
        prices: {
          regular: product.prices.regular,
          sale: product.prices.sale || 0
        },
        sizes: product.sizes.length > 0 ? product.sizes : [''],
        isActive: product.isActive,
        isFeatured: product.isFeatured,
        stockQuantity: product.stockQuantity
      });
    } else {
      // Set default category if available
      if (categories.length > 0) {
        setFormData(prev => ({ ...prev, category: categories[0].name }));
      }
    }
  }, [product, categories]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    
    if (name === 'prices.regular' || name === 'prices.sale') {
      const priceField = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        prices: {
          ...prev.prices,
          [priceField]: parseFloat(value) || 0
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleArrayChange = (field: 'images' | 'colors' | 'sizes', index: number, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }));
  };

  const addArrayItem = (field: 'images' | 'colors' | 'sizes') => {
    setFormData(prev => ({
      ...prev,
      [field]: [...prev[field], '']
    }));
  };

  const removeArrayItem = (field: 'images' | 'colors' | 'sizes', index: number) => {
    if (formData[field].length > 1) {
      setFormData(prev => ({
        ...prev,
        [field]: prev[field].filter((_, i) => i !== index)
      }));
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Product name is required';
    }

    if (!formData.category) {
      newErrors.category = 'Category is required';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }

    if (formData.prices.regular <= 0) {
      newErrors['prices.regular'] = 'Regular price must be greater than 0';
    }

    if (formData.prices.sale > 0 && formData.prices.sale >= formData.prices.regular) {
      newErrors['prices.sale'] = 'Sale price must be less than regular price';
    }

    if (formData.stockQuantity < 0) {
      newErrors.stockQuantity = 'Stock quantity cannot be negative';
    }

    // Validate arrays
    const validImages = formData.images.filter(img => img.trim());
    if (validImages.length === 0) {
      newErrors.images = 'At least one image is required';
    }

    const validColors = formData.colors.filter(color => color.trim());
    if (validColors.length === 0) {
      newErrors.colors = 'At least one color is required';
    }

    const validSizes = formData.sizes.filter(size => size.trim());
    if (validSizes.length === 0) {
      newErrors.sizes = 'At least one size is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Clean up empty values from arrays
      const cleanData = {
        ...formData,
        images: formData.images.filter(img => img.trim()),
        colors: formData.colors.filter(color => color.trim()),
        sizes: formData.sizes.filter(size => size.trim()),
        prices: {
          regular: formData.prices.regular,
          sale: formData.prices.sale > 0 ? formData.prices.sale : undefined
        }
      };
      onSave(cleanData);
    }
  };

  const isEditing = !!product;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-light-card dark:bg-dark-card rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-light-border dark:border-dark-border">
          <h2 className="text-xl font-semibold text-light-text dark:text-dark-text">
            {isEditing ? 'Edit Product' : 'Add New Product'}
          </h2>
          <button
            onClick={onClose}
            className="text-muted hover:text-light-text dark:hover:text-dark-text transition-colors"
          >
            <XIcon className="w-6 h-6" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Product Name */}
            <div className="md:col-span-2">
              <label htmlFor="name" className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                Product Name *
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className={`input-field ${errors.name ? 'border-red-500 focus:ring-red-500' : ''}`}
                placeholder="e.g., Summer Floral Dress"
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Category */}
            <div>
              <label htmlFor="category" className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                Category *
              </label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className={`input-field ${errors.category ? 'border-red-500 focus:ring-red-500' : ''}`}
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.name}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.category}
                </p>
              )}
            </div>

            {/* Stock Quantity */}
            <div>
              <label htmlFor="stockQuantity" className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                Stock Quantity *
              </label>
              <input
                type="number"
                id="stockQuantity"
                name="stockQuantity"
                min="0"
                value={formData.stockQuantity}
                onChange={handleInputChange}
                className={`input-field ${errors.stockQuantity ? 'border-red-500 focus:ring-red-500' : ''}`}
                placeholder="0"
              />
              {errors.stockQuantity && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.stockQuantity}
                </p>
              )}
            </div>

            {/* Regular Price */}
            <div>
              <label htmlFor="prices.regular" className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                Regular Price (R) *
              </label>
              <input
                type="number"
                id="prices.regular"
                name="prices.regular"
                min="0"
                step="0.01"
                value={formData.prices.regular}
                onChange={handleInputChange}
                className={`input-field ${errors['prices.regular'] ? 'border-red-500 focus:ring-red-500' : ''}`}
                placeholder="0.00"
              />
              {errors['prices.regular'] && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors['prices.regular']}
                </p>
              )}
            </div>

            {/* Sale Price */}
            <div>
              <label htmlFor="prices.sale" className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
                Sale Price (R) (Optional)
              </label>
              <input
                type="number"
                id="prices.sale"
                name="prices.sale"
                min="0"
                step="0.01"
                value={formData.prices.sale || ''}
                onChange={handleInputChange}
                className={`input-field ${errors['prices.sale'] ? 'border-red-500 focus:ring-red-500' : ''}`}
                placeholder="0.00"
              />
              {errors['prices.sale'] && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors['prices.sale']}
                </p>
              )}
            </div>
          </div>

          {/* Description */}
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
              Description *
            </label>
            <textarea
              id="description"
              name="description"
              rows={3}
              value={formData.description}
              onChange={handleInputChange}
              className={`input-field ${errors.description ? 'border-red-500 focus:ring-red-500' : ''}`}
              placeholder="Describe the product..."
            />
            {errors.description && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.description}
              </p>
            )}
          </div>

          {/* Images */}
          <div>
            <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
              Product Images *
            </label>
            <div className="space-y-2">
              {formData.images.map((image, index) => (
                <div key={index} className="flex space-x-2">
                  <input
                    type="url"
                    value={image}
                    onChange={(e) => handleArrayChange('images', index, e.target.value)}
                    className={`flex-1 input-field ${errors.images ? 'border-red-500 focus:ring-red-500' : ''}`}
                    placeholder="https://example.com/image.jpg"
                  />
                  {formData.images.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayItem('images', index)}
                      className="btn-outline btn-sm text-red-600 hover:text-red-700"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayItem('images')}
                className="btn-outline btn-sm"
              >
                <PlusIcon className="w-4 h-4 mr-1" />
                Add Image
              </button>
            </div>
            {errors.images && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.images}
              </p>
            )}
          </div>

          {/* Colors */}
          <div>
            <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
              Available Colors *
            </label>
            <div className="space-y-2">
              {formData.colors.map((color, index) => (
                <div key={index} className="flex space-x-2">
                  <input
                    type="text"
                    value={color}
                    onChange={(e) => handleArrayChange('colors', index, e.target.value)}
                    className={`flex-1 input-field ${errors.colors ? 'border-red-500 focus:ring-red-500' : ''}`}
                    placeholder="e.g., Blue, Red, Green"
                  />
                  {formData.colors.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayItem('colors', index)}
                      className="btn-outline btn-sm text-red-600 hover:text-red-700"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayItem('colors')}
                className="btn-outline btn-sm"
              >
                <PlusIcon className="w-4 h-4 mr-1" />
                Add Color
              </button>
            </div>
            {errors.colors && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.colors}
              </p>
            )}
          </div>

          {/* Sizes */}
          <div>
            <label className="block text-sm font-medium text-light-text dark:text-dark-text mb-2">
              Available Sizes *
            </label>
            <div className="space-y-2">
              {formData.sizes.map((size, index) => (
                <div key={index} className="flex space-x-2">
                  <input
                    type="text"
                    value={size}
                    onChange={(e) => handleArrayChange('sizes', index, e.target.value)}
                    className={`flex-1 input-field ${errors.sizes ? 'border-red-500 focus:ring-red-500' : ''}`}
                    placeholder="e.g., XS, S, M, L, XL"
                  />
                  {formData.sizes.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeArrayItem('sizes', index)}
                      className="btn-outline btn-sm text-red-600 hover:text-red-700"
                    >
                      <TrashIcon className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={() => addArrayItem('sizes')}
                className="btn-outline btn-sm"
              >
                <PlusIcon className="w-4 h-4 mr-1" />
                Add Size
              </button>
            </div>
            {errors.sizes && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {errors.sizes}
              </p>
            )}
          </div>

          {/* Status Options */}
          <div className="flex space-x-6">
            <div className="flex items-center">
              <input
                type="checkbox"
                id="isActive"
                name="isActive"
                checked={formData.isActive}
                onChange={handleInputChange}
                className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-light-border dark:border-dark-border rounded bg-light-card dark:bg-dark-card"
              />
              <label htmlFor="isActive" className="ml-2 block text-sm text-light-text dark:text-dark-text">
                Product is active (visible to customers)
              </label>
            </div>
            <div className="flex items-center">
              <input
                type="checkbox"
                id="isFeatured"
                name="isFeatured"
                checked={formData.isFeatured}
                onChange={handleInputChange}
                className="h-4 w-4 text-secondary-600 focus:ring-secondary-500 border-light-border dark:border-dark-border rounded bg-light-card dark:bg-dark-card"
              />
              <label htmlFor="isFeatured" className="ml-2 block text-sm text-light-text dark:text-dark-text">
                Featured product
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-3 pt-6 border-t border-light-border dark:border-dark-border">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 btn-outline"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 btn-primary"
            >
              {isEditing ? 'Update Product' : 'Create Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductModal;
