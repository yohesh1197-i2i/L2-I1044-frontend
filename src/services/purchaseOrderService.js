import api from './api';

export const purchaseOrderService = {
  // Get all purchase orders with pagination and filters
  getPurchaseOrders: async (params = {}) => {
    const response = await api.get('/purchase-orders', { params });
    return response.data;
  },

  // Get purchase order by ID
  getPurchaseOrder: async (id) => {
    const response = await api.get(`/purchase-orders/${id}`);
    return response.data;
  },

  // Create new purchase order
  createPurchaseOrder: async (orderData) => {
    const response = await api.post('/purchase-orders', orderData);
    return response.data;
  },

  // Update purchase order
  updatePurchaseOrder: async (id, orderData) => {
    const response = await api.put(`/purchase-orders/${id}`, orderData);
    return response.data;
  },

  // Delete purchase order
  deletePurchaseOrder: async (id) => {
    const response = await api.delete(`/purchase-orders/${id}`);
    return response.data;
  },

  // Approve purchase order
  approvePurchaseOrder: async (id) => {
    const response = await api.post(`/purchase-orders/${id}/approve`);
    return response.data;
  },

  // Reject purchase order
  rejectPurchaseOrder: async (id, reason) => {
    const response = await api.post(`/purchase-orders/${id}/reject`, { reason });
    return response.data;
  },

  // Get purchase orders by status
  getPurchaseOrdersByStatus: async (status, params = {}) => {
    const response = await api.get(`/purchase-orders/status/${status}`, { params });
    return response.data;
  },

  // Get purchase orders by supplier
  getPurchaseOrdersBySupplier: async (supplierId, params = {}) => {
    const response = await api.get(`/purchase-orders/supplier/${supplierId}`, { params });
    return response.data;
  },

  // Search purchase orders
  searchPurchaseOrders: async (query, params = {}) => {
    const response = await api.get('/purchase-orders/search', {
      params: { q: query, ...params }
    });
    return response.data;
  },

  // Bulk operations
  bulkDelete: async (ids) => {
    const response = await api.post('/purchase-orders/bulk-delete', { ids });
    return response.data;
  },

  bulkApprove: async (ids) => {
    const response = await api.post('/purchase-orders/bulk-approve', { ids });
    return response.data;
  },

  // Export purchase orders
  exportPurchaseOrders: async (params = {}) => {
    const response = await api.get('/purchase-orders/export', { 
      params,
      responseType: 'blob'
    });
    return response.data;
  },

  // Get purchase order statistics
  getPurchaseOrderStats: async (params = {}) => {
    const response = await api.get('/purchase-orders/stats', { params });
    return response.data;
  },
}; 