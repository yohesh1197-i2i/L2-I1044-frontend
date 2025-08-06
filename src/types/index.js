// User Types
export const USER_ROLES = {
  ADMIN: 'ADMIN',
  MANAGER: 'MANAGER',
  USER: 'USER',
};

// Purchase Order Status
export const PURCHASE_ORDER_STATUS = {
  DRAFT: 'DRAFT',
  PENDING: 'PENDING',
  APPROVED: 'APPROVED',
  ORDERED: 'ORDERED',
  RECEIVED: 'RECEIVED',
  CANCELLED: 'CANCELLED',
};

// Alert Types
export const ALERT_TYPES = {
  LOW_STOCK: 'LOW_STOCK',
  OUT_OF_STOCK: 'OUT_OF_STOCK',
  OVERSTOCK: 'OVERSTOCK',
};

// Transaction Types
export const TRANSACTION_TYPES = {
  PURCHASE: 'PURCHASE',
  SALE: 'SALE',
  ADJUSTMENT: 'ADJUSTMENT',
  TRANSFER_IN: 'TRANSFER_IN',
  TRANSFER_OUT: 'TRANSFER_OUT',
  RETURN: 'RETURN',
};

// API Response Types
export const API_RESPONSE_STATUS = {
  SUCCESS: 'success',
  ERROR: 'error',
};

// Navigation Types
export const NAVIGATION_ITEMS = {
  DASHBOARD: 'dashboard',
  PRODUCTS: 'products',
  INVENTORY: 'inventory',
  PURCHASE_ORDERS: 'purchase-orders',
  WAREHOUSES: 'warehouses',
  SUPPLIERS: 'suppliers',
  REPORTS: 'reports',
  USERS: 'users',
  SETTINGS: 'settings',
};

// Form Validation Types
export const VALIDATION_TYPES = {
  REQUIRED: 'required',
  EMAIL: 'email',
  MIN_LENGTH: 'minLength',
  MAX_LENGTH: 'maxLength',
  PATTERN: 'pattern',
  CUSTOM: 'custom',
};

// Chart Types
export const CHART_TYPES = {
  LINE: 'line',
  BAR: 'bar',
  PIE: 'pie',
  AREA: 'area',
  SCATTER: 'scatter',
};

// Filter Types
export const FILTER_TYPES = {
  TEXT: 'text',
  SELECT: 'select',
  DATE_RANGE: 'dateRange',
  NUMBER_RANGE: 'numberRange',
  BOOLEAN: 'boolean',
};

// Sort Types
export const SORT_TYPES = {
  ASC: 'asc',
  DESC: 'desc',
};

// Pagination Types
export const PAGINATION_DEFAULTS = {
  PAGE: 1,
  LIMIT: 10,
  MAX_LIMIT: 100,
};

// Theme Types
export const THEME_MODES = {
  LIGHT: 'light',
  DARK: 'dark',
};

// Notification Types
export const NOTIFICATION_TYPES = {
  SUCCESS: 'success',
  ERROR: 'error',
  WARNING: 'warning',
  INFO: 'info',
};

// Modal Types
export const MODAL_TYPES = {
  CONFIRM: 'confirm',
  FORM: 'form',
  DETAILS: 'details',
  DELETE: 'delete',
};

// Export all types as a single object for easy importing
export const TYPES = {
  USER_ROLES,
  PURCHASE_ORDER_STATUS,
  ALERT_TYPES,
  TRANSACTION_TYPES,
  API_RESPONSE_STATUS,
  NAVIGATION_ITEMS,
  VALIDATION_TYPES,
  CHART_TYPES,
  FILTER_TYPES,
  SORT_TYPES,
  PAGINATION_DEFAULTS,
  THEME_MODES,
  NOTIFICATION_TYPES,
  MODAL_TYPES,
}; 