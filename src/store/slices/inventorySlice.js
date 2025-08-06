import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { inventoryService } from '../../services/inventoryService';

// Async thunks
export const fetchInventory = createAsyncThunk(
  'inventory/fetchInventory',
  async (params, { rejectWithValue }) => {
    try {
      const response = await inventoryService.getInventory(params);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to fetch inventory');
    }
  }
);

export const createStockMovement = createAsyncThunk(
  'inventory/createStockMovement',
  async (movementData, { rejectWithValue }) => {
    try {
      const response = await inventoryService.createStockMovement(movementData);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to create stock movement');
    }
  }
);

export const getInventoryReport = createAsyncThunk(
  'inventory/getInventoryReport',
  async (params, { rejectWithValue }) => {
    try {
      const response = await inventoryService.getInventoryReport(params);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to get inventory report');
    }
  }
);

export const getLowStockAlerts = createAsyncThunk(
  'inventory/getLowStockAlerts',
  async (params, { rejectWithValue }) => {
    try {
      const response = await inventoryService.getLowStockAlerts(params);
      return response;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || 'Failed to get low stock alerts');
    }
  }
);

const initialState = {
  inventory: [],
  stockMovements: [],
  inventoryReport: null,
  lowStockAlerts: [],
  loading: false,
  error: null,
  totalCount: 0,
  currentPage: 1,
  pageSize: 10,
};

const inventorySlice = createSlice({
  name: 'inventory',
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
    clearInventoryReport: (state) => {
      state.inventoryReport = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch inventory
      .addCase(fetchInventory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchInventory.fulfilled, (state, action) => {
        state.loading = false;
        state.inventory = action.payload.data.inventory || [];
        state.totalCount = action.payload.data.pagination?.totalCount || 0;
      })
      .addCase(fetchInventory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Create stock movement
      .addCase(createStockMovement.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createStockMovement.fulfilled, (state, action) => {
        state.loading = false;
        state.stockMovements.unshift(action.payload);
        // Update inventory levels
        const inventoryItem = state.inventory.find(item => 
          item.productId === action.payload.productId && 
          item.warehouseId === action.payload.warehouseId
        );
        if (inventoryItem) {
          if (action.payload.type === 'IN') {
            inventoryItem.quantity += action.payload.quantity;
          } else if (action.payload.type === 'OUT') {
            inventoryItem.quantity -= action.payload.quantity;
          }
        }
      })
      .addCase(createStockMovement.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Get inventory report
      .addCase(getInventoryReport.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getInventoryReport.fulfilled, (state, action) => {
        state.loading = false;
        state.inventoryReport = action.payload;
      })
      .addCase(getInventoryReport.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Get low stock alerts
      .addCase(getLowStockAlerts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getLowStockAlerts.fulfilled, (state, action) => {
        state.loading = false;
        state.lowStockAlerts = action.payload.data.alerts || [];
      })
      .addCase(getLowStockAlerts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, setCurrentPage, setPageSize, clearInventoryReport } = inventorySlice.actions;
export default inventorySlice.reducer; 