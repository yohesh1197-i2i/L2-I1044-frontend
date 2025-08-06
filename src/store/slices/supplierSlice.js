import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Mock supplier service - replace with actual API service when available
const mockSuppliers = [
  { id: 1, name: 'Tech Supplies Inc.', email: 'contact@techsupplies.com', phone: '+1-555-0101', address: '123 Tech Street, Silicon Valley, CA' },
  { id: 2, name: 'Global Electronics', email: 'sales@globalelec.com', phone: '+1-555-0102', address: '456 Electronics Ave, Austin, TX' },
  { id: 3, name: 'Quality Parts Co.', email: 'info@qualityparts.com', phone: '+1-555-0103', address: '789 Parts Blvd, Seattle, WA' },
  { id: 4, name: 'Industrial Supply Ltd.', email: 'orders@industrialsupply.com', phone: '+1-555-0104', address: '321 Industrial Way, Chicago, IL' },
  { id: 5, name: 'Premium Components', email: 'support@premiumcomp.com', phone: '+1-555-0105', address: '654 Component Dr, Boston, MA' },
];

// Async thunks
export const fetchSuppliers = createAsyncThunk(
  'suppliers/fetchSuppliers',
  async (params = {}, { rejectWithValue }) => {
    try {
      // Mock API call - replace with actual API service
      await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay
      return { data: { suppliers: mockSuppliers, pagination: { totalCount: mockSuppliers.length } } };
    } catch (error) {
      return rejectWithValue('Failed to fetch suppliers');
    }
  }
);

export const createSupplier = createAsyncThunk(
  'suppliers/createSupplier',
  async (supplierData, { rejectWithValue }) => {
    try {
      // Mock API call - replace with actual API service
      await new Promise(resolve => setTimeout(resolve, 500));
      const newSupplier = { id: Date.now(), ...supplierData };
      return { data: { supplier: newSupplier } };
    } catch (error) {
      return rejectWithValue('Failed to create supplier');
    }
  }
);

export const updateSupplier = createAsyncThunk(
  'suppliers/updateSupplier',
  async ({ id, ...supplierData }, { rejectWithValue }) => {
    try {
      // Mock API call - replace with actual API service
      await new Promise(resolve => setTimeout(resolve, 500));
      const updatedSupplier = { id, ...supplierData };
      return { data: { supplier: updatedSupplier } };
    } catch (error) {
      return rejectWithValue('Failed to update supplier');
    }
  }
);

export const deleteSupplier = createAsyncThunk(
  'suppliers/deleteSupplier',
  async (id, { rejectWithValue }) => {
    try {
      // Mock API call - replace with actual API service
      await new Promise(resolve => setTimeout(resolve, 500));
      return id;
    } catch (error) {
      return rejectWithValue('Failed to delete supplier');
    }
  }
);

const initialState = {
  suppliers: [],
  supplier: null,
  loading: false,
  error: null,
  totalCount: 0,
  currentPage: 1,
  pageSize: 10,
};

const supplierSlice = createSlice({
  name: 'suppliers',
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
    clearSupplier: (state) => {
      state.supplier = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch suppliers
      .addCase(fetchSuppliers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSuppliers.fulfilled, (state, action) => {
        state.loading = false;
        state.suppliers = action.payload.data.suppliers || [];
        state.totalCount = action.payload.data.pagination?.totalCount || 0;
      })
      .addCase(fetchSuppliers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Create supplier
      .addCase(createSupplier.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createSupplier.fulfilled, (state, action) => {
        state.loading = false;
        state.suppliers.unshift(action.payload.data.supplier);
        state.totalCount += 1;
      })
      .addCase(createSupplier.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Update supplier
      .addCase(updateSupplier.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateSupplier.fulfilled, (state, action) => {
        state.loading = false;
        const updatedSupplier = action.payload.data.supplier;
        const index = state.suppliers.findIndex(s => s.id === updatedSupplier.id);
        if (index !== -1) {
          state.suppliers[index] = updatedSupplier;
        }
      })
      .addCase(updateSupplier.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Delete supplier
      .addCase(deleteSupplier.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteSupplier.fulfilled, (state, action) => {
        state.loading = false;
        state.suppliers = state.suppliers.filter(s => s.id !== action.payload);
        state.totalCount -= 1;
      })
      .addCase(deleteSupplier.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { clearError, setCurrentPage, setPageSize, clearSupplier } = supplierSlice.actions;
export default supplierSlice.reducer; 