import api from './api';

export const productService = {
  // Get all products with pagination and filters
  getProducts: async (params = {}) => {
    const response = await api.get('/products', { params });
    return response.data;
  },

  // Get product by ID
  getProduct: async (id) => {
    const response = await api.get(`/products/${id}`);
    return response.data;
  },

  // Create new product
  createProduct: async (productData) => {
    const response = await api.post('/products', productData);
    return response.data;
  },

  // Update product
  updateProduct: async (id, productData) => {
    const response = await api.put(`/products/${id}`, productData);
    return response.data;
  },

  // Delete product
  deleteProduct: async (id) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
  },

  // Get product categories
  getCategories: async () => {
    const response = await api.get('/products/categories');
    return response.data;
  },

  // Search products
  searchProducts: async (query, params = {}) => {
    const response = await api.get('/products/search', {
      params: { q: query, ...params }
    });
    return response.data;
  },

  // Bulk operations
  bulkDelete: async (ids) => {
    const response = await api.post('/products/bulk-delete', { ids });
    return response.data;
  },

  bulkUpdate: async (updates) => {
    const response = await api.post('/products/bulk-update', updates);
    return response.data;
  },
}; 