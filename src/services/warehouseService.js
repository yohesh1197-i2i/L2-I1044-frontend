import api from './api';

export const warehouseService = {
  // Get all warehouses with pagination and filters
  getWarehouses: async (params = {}) => {
    const response = await api.get('/warehouses', { params });
    return response.data;
  },

  // Get warehouse by ID
  getWarehouse: async (id) => {
    const response = await api.get(`/warehouses/${id}`);
    return response.data;
  },

  // Create new warehouse
  createWarehouse: async (warehouseData) => {
    const response = await api.post('/warehouses', warehouseData);
    return response.data;
  },

  // Update warehouse
  updateWarehouse: async (id, warehouseData) => {
    const response = await api.put(`/warehouses/${id}`, warehouseData);
    return response.data;
  },

  // Delete warehouse
  deleteWarehouse: async (id) => {
    const response = await api.delete(`/warehouses/${id}`);
    return response.data;
  },

  // Get warehouse capacity
  getWarehouseCapacity: async (id) => {
    const response = await api.get(`/warehouses/${id}/capacity`);
    return response.data;
  },

  // Get warehouse inventory
  getWarehouseInventory: async (id, params = {}) => {
    const response = await api.get(`/warehouses/${id}/inventory`, { params });
    return response.data;
  },

  // Search warehouses
  searchWarehouses: async (query, params = {}) => {
    const response = await api.get('/warehouses/search', {
      params: { q: query, ...params }
    });
    return response.data;
  },

  // Bulk operations
  bulkDelete: async (ids) => {
    const response = await api.post('/warehouses/bulk-delete', { ids });
    return response.data;
  },

  bulkUpdate: async (updates) => {
    const response = await api.post('/warehouses/bulk-update', updates);
    return response.data;
  },
}; 