import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { purchaseOrderService } from '../../services/purchaseOrderService';

// Async thunks
export const fetchPurchaseOrders = createAsyncThunk(
  'purchaseOrders/fetchPurchaseOrders',
  async (params, { rejectWithValue }) => {
    try {
      const response = await purchaseOrderService.getPurchaseOrders(params);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch purchase orders');
    }
  }
);

export const createPurchaseOrder = createAsyncThunk(
  'purchaseOrders/createPurchaseOrder',
  async (orderData, { rejectWithValue }) => {
    try {
      const response = await purchaseOrderService.createPurchaseOrder(orderData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create purchase order');
    }
  }
);

export const updatePurchaseOrder = createAsyncThunk(
  'purchaseOrders/updatePurchaseOrder',
  async (orderData, { rejectWithValue }) => {
    try {
      const { id, ...data } = orderData;
      const response = await purchaseOrderService.updatePurchaseOrder(id, data);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to update purchase order');
    }
  }
);

export const approvePurchaseOrder = createAsyncThunk(
  'purchaseOrders/approvePurchaseOrder',
  async (id, { rejectWithValue }) => {
    try {
      const response = await purchaseOrderService.approvePurchaseOrder(id);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to approve purchase order');
    }
  }
);

export const deletePurchaseOrder = createAsyncThunk(
  'purchaseOrders/deletePurchaseOrder',
  async (id, { rejectWithValue }) => {
    try {
      await purchaseOrderService.deletePurchaseOrder(id);
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to delete purchase order');
    }
  }
);

const initialState = {
  purchaseOrders: [],
  purchaseOrder: null,
  loading: false,
  error: null,
  totalCount: 0,
  currentPage: 1,
  pageSize: 10,
};

const purchaseOrderSlice = createSlice({
  name: 'purchaseOrders',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload;
    },
    setPageSize: (state, action) => {
      state.pageSize = action.payload;
    },
    clearPurchaseOrder: (state) => {
      state.purchaseOrder = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch purchase orders
      .addCase(fetchPurchaseOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPurchaseOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.purchaseOrders = action.payload.data.purchaseOrders || [];
        state.totalCount = action.payload.data.pagination?.totalCount || 0;
      })
      .addCase(fetchPurchaseOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Create purchase order
      .addCase(createPurchaseOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createPurchaseOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.purchaseOrders.unshift(action.payload.data.purchaseOrder || action.payload.data);
        state.totalCount += 1;
      })
      .addCase(createPurchaseOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update purchase order
      .addCase(updatePurchaseOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updatePurchaseOrder.fulfilled, (state, action) => {
        state.loading = false;
        const updatedPO = action.payload.data.purchaseOrder || action.payload.data;
        const index = state.purchaseOrders.findIndex(po => po.id === updatedPO.id);
        if (index !== -1) {
          state.purchaseOrders[index] = updatedPO;
        }
      })
      .addCase(updatePurchaseOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Approve purchase order
      .addCase(approvePurchaseOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(approvePurchaseOrder.fulfilled, (state, action) => {
        state.loading = false;
        const updatedPO = action.payload.data.purchaseOrder || action.payload.data;
        const index = state.purchaseOrders.findIndex(po => po.id === updatedPO.id);
        if (index !== -1) {
          state.purchaseOrders[index] = updatedPO;
        }
      })
      .addCase(approvePurchaseOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Delete purchase order
      .addCase(deletePurchaseOrder.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deletePurchaseOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.purchaseOrders = state.purchaseOrders.filter(po => po.id !== action.payload);
        state.totalCount -= 1;
      })
      .addCase(deletePurchaseOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, setCurrentPage, setPageSize, clearPurchaseOrder } = purchaseOrderSlice.actions;
export default purchaseOrderSlice.reducer; 