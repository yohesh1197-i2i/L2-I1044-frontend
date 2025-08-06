import api from './api';

export const inventoryService = {
  // Get inventory with pagination and filters
  getInventory: async (params = {}) => {
    const response = await api.get('/inventory', { params });
    return response.data;
  },

  // Get inventory item by ID
  getInventoryItem: async (id) => {
    const response = await api.get(`/inventory/${id}`);
    return response.data;
  },

  // Create stock movement
  createStockMovement: async (movementData) => {
    const response = await api.post('/inventory/movements', movementData);
    return response.data;
  },

  // Get stock movements
  getStockMovements: async (params = {}) => {
    const response = await api.get('/inventory/movements', { params });
    return response.data;
  },

  // Get inventory report
  getInventoryReport: async (params = {}) => {
    const response = await api.get('/inventory/report', { params });
    return response.data;
  },

  // Get low stock alerts
  getLowStockAlerts: async (params = {}) => {
    const response = await api.get('/inventory/low-stock-alerts', { params });
    return response.data;
  },

  // Update inventory item
  updateInventoryItem: async (id, inventoryData) => {
    const response = await api.put(`/inventory/${id}`, inventoryData);
    return response.data;
  },

  // Bulk stock movement
  bulkStockMovement: async (movements) => {
    const response = await api.post('/inventory/bulk-movement', movements);
    return response.data;
  },

  // Get inventory by product
  getInventoryByProduct: async (productId, params = {}) => {
    const response = await api.get(`/inventory/product/${productId}`, { params });
    return response.data;
  },

  // Get inventory by warehouse
  getInventoryByWarehouse: async (warehouseId, params = {}) => {
    const response = await api.get(`/inventory/warehouse/${warehouseId}`, { params });
    return response.data;
  },

  // Export inventory
  exportInventory: async (params = {}) => {
    const response = await api.get('/inventory/export', { 
      params,
      responseType: 'blob'
    });
    return response.data;
  },

  // Import inventory
  importInventory: async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/inventory/import', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },
}; 