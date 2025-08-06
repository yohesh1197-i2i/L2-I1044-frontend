import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import productReducer from './slices/productSlice';
import warehouseReducer from './slices/warehouseSlice';
import inventoryReducer from './slices/inventorySlice';
import purchaseOrderReducer from './slices/purchaseOrderSlice';
import supplierReducer from './slices/supplierSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productReducer,
    warehouses: warehouseReducer,
    inventory: inventoryReducer,
    purchaseOrders: purchaseOrderReducer,
    suppliers: supplierReducer,
    ui: uiReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export default store; 