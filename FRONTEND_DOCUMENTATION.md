# Frontend Documentation - Inventory Management System

## 📋 Table of Contents
1. [Overview](#overview)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Component Architecture](#component-architecture)
5. [State Management](#state-management)
6. [API Integration](#api-integration)
7. [Routing](#routing)
8. [Authentication](#authentication)
9. [Testing](#testing)
10. [Development Guide](#development-guide)

## 🎯 Overview

The frontend is a React-based single-page application (SPA) built with Vite, featuring a modern Material-UI design system and comprehensive state management with Redux Toolkit. The application provides a complete inventory management interface with real-time data synchronization.

## 🛠 Technology Stack

- **Framework**: React 19.1.0
- **Build Tool**: Vite 5.0.8
- **UI Library**: Material-UI (MUI) 5.15.10
- **State Management**: Redux Toolkit 2.0.1
- **Routing**: React Router DOM 6.21.3
- **Form Handling**: React Hook Form 7.49.3 + Yup validation
- **HTTP Client**: Axios 1.6.7
- **Data Grid**: MUI X Data Grid 6.19.4
- **Charts**: Recharts 2.10.4 + MUI X Charts 6.19.4
- **Testing**: Vitest 1.2.1
- **Styling**: Emotion (CSS-in-JS)

## 📁 Project Structure

```
frontend/
├── public/                 # Static assets
├── src/
│   ├── assets/            # Images, icons, etc.
│   ├── components/        # Reusable UI components
│   │   ├── auth/         # Authentication components
│   │   └── layout/       # Layout components
│   ├── hooks/            # Custom React hooks
│   ├── pages/            # Page components
│   ├── services/         # API services
│   ├── store/            # Redux store configuration
│   │   └── slices/       # Redux slices
│   ├── styles/           # Global styles
│   ├── tests/            # Test files
│   ├── types/            # TypeScript types (if applicable)
│   ├── utils/            # Utility functions
│   ├── App.jsx           # Main App component
│   ├── main.jsx          # Application entry point
│   └── index.css         # Global CSS
├── package.json
├── vite.config.js
└── README.md
```

## 🧩 Component Architecture

### Layout Components

#### `Layout.jsx`
- **Purpose**: Main layout wrapper with sidebar and navbar
- **Features**: Responsive design, sidebar toggle, content area
- **Props**: `children` (page content)

#### `Sidebar.jsx`
- **Purpose**: Navigation sidebar with menu items
- **Features**: 
  - Dynamic menu based on user permissions
  - Active route highlighting
  - Collapsible on mobile
- **State**: Uses Redux for authentication state

#### `Navbar.jsx`
- **Purpose**: Top navigation bar
- **Features**:
  - User profile menu
  - Notifications system
  - Sidebar toggle for mobile
  - Breadcrumb navigation

### Authentication Components

#### `LoginForm.jsx`
- **Purpose**: User login interface
- **Features**:
  - Form validation with Yup
  - Password visibility toggle
  - Error handling
  - Redirect on success

#### `RegisterForm.jsx`
- **Purpose**: User registration interface
- **Features**:
  - Comprehensive form validation
  - Password strength requirements
  - Company information collection

### Page Components

#### `Dashboard.jsx`
- **Purpose**: Main dashboard with overview metrics
- **Features**:
  - Real-time statistics cards
  - Recent activity lists
  - Low stock alerts
  - Quick action buttons

#### `Products.jsx`
- **Purpose**: Product management interface
- **Features**:
  - Data grid with sorting/filtering
  - CRUD operations
  - Bulk operations
  - Search functionality

#### `Warehouses.jsx`
- **Purpose**: Warehouse management interface
- **Features**:
  - Warehouse CRUD operations
  - Capacity management
  - Status tracking

#### `Inventory.jsx`
- **Purpose**: Inventory tracking and stock movements
- **Features**:
  - Stock level monitoring
  - Movement history
  - Low stock alerts
  - Stock adjustment tools

## 🔄 State Management

### Redux Store Structure

```javascript
{
  auth: {
    user: null,
    token: string,
    isAuthenticated: boolean,
    loading: boolean,
    error: string
  },
  products: {
    products: [],
    product: null,
    loading: boolean,
    error: string,
    totalCount: number,
    currentPage: number,
    pageSize: number
  },
  warehouses: {
    warehouses: [],
    warehouse: null,
    loading: boolean,
    error: string,
    totalCount: number,
    currentPage: number,
    pageSize: number
  },
  inventory: {
    inventory: [],
    stockMovements: [],
    inventoryReport: null,
    lowStockAlerts: [],
    loading: boolean,
    error: string,
    totalCount: number,
    currentPage: number,
    pageSize: number
  },
  purchaseOrders: {
    purchaseOrders: [],
    purchaseOrder: null,
    loading: boolean,
    error: string,
    totalCount: number,
    currentPage: number,
    pageSize: number
  },
  ui: {
    sidebarOpen: boolean,
    notifications: [],
    theme: string,
    language: string
  }
}
```

### Redux Slices

#### `authSlice.js`
- **Actions**: login, logout, getCurrentUser, clearError
- **Async Thunks**: Authentication API calls
- **State**: User authentication status and data

#### `productSlice.js`
- **Actions**: CRUD operations, pagination, search
- **Async Thunks**: Product API integration
- **State**: Product list and management

#### `warehouseSlice.js`
- **Actions**: Warehouse CRUD operations
- **Async Thunks**: Warehouse API integration
- **State**: Warehouse management

#### `inventorySlice.js`
- **Actions**: Stock movements, inventory tracking
- **Async Thunks**: Inventory API integration
- **State**: Inventory levels and movements

#### `purchaseOrderSlice.js`
- **Actions**: Purchase order management
- **Async Thunks**: Purchase order API integration
- **State**: Purchase order tracking

#### `uiSlice.js`
- **Actions**: UI state management
- **State**: Notifications, sidebar, theme preferences

## 🔌 API Integration

### Service Layer

#### `api.js`
- **Purpose**: Axios configuration and interceptors
- **Features**:
  - Base URL configuration
  - Authentication token injection
  - Error handling and redirects
  - Request/response interceptors

#### Service Modules
- `authService.js`: Authentication endpoints
- `productService.js`: Product management
- `warehouseService.js`: Warehouse operations
- `inventoryService.js`: Inventory tracking
- `purchaseOrderService.js`: Purchase order management

### API Endpoints

```javascript
// Authentication
POST /api/auth/login
POST /api/auth/register
POST /api/auth/logout
GET /api/auth/me

// Products
GET /api/products
POST /api/products
PUT /api/products/:id
DELETE /api/products/:id

// Warehouses
GET /api/warehouses
POST /api/warehouses
PUT /api/warehouses/:id
DELETE /api/warehouses/:id

// Inventory
GET /api/inventory
POST /api/inventory/movements
GET /api/inventory/report
GET /api/inventory/low-stock-alerts

// Purchase Orders
GET /api/purchase-orders
POST /api/purchase-orders
PUT /api/purchase-orders/:id
POST /api/purchase-orders/:id/approve
```

## 🛣 Routing

### Route Structure

```javascript
/                    → Redirect to /dashboard
/login              → Login page
/register           → Registration page
/dashboard          → Main dashboard
/products           → Product management
/warehouses         → Warehouse management
/inventory          → Inventory tracking
/purchase-orders    → Purchase order management
/reports            → Reports and analytics
/profile            → User profile
/settings           → Application settings
```

### Route Protection

- **Protected Routes**: Require authentication
- **Public Routes**: Accessible without authentication
- **Automatic Redirects**: Based on authentication status

## 🔐 Authentication

### Authentication Flow

1. **Login**: User credentials → JWT token → Store in localStorage
2. **Token Validation**: Automatic token validation on app load
3. **Route Protection**: Redirect to login if token invalid
4. **Logout**: Clear token and redirect to login

### Security Features

- JWT token storage in localStorage
- Automatic token injection in API requests
- Token expiration handling
- Secure logout with server-side token invalidation

## 🧪 Testing

### Test Structure

```
tests/
├── components/     # Component tests
├── pages/         # Page tests
├── store/         # Redux tests
└── utils/         # Utility tests
```

### Testing Tools

- **Vitest**: Fast unit testing
- **React Testing Library**: Component testing
- **MSW**: API mocking
- **Coverage**: Test coverage reporting

### Test Examples

```javascript
// Component Test
describe('LoginForm', () => {
  it('validates form inputs', () => {
    // Test implementation
  });
  
  it('handles login submission', () => {
    // Test implementation
  });
});

// Redux Test
describe('authSlice', () => {
  it('handles login success', () => {
    // Test implementation
  });
});
```

## 🚀 Development Guide

### Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Setup**
   ```bash
   cp env.example .env
   # Configure API_BASE_URL and other variables
   ```

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Run Tests**
   ```bash
   npm test
   npm run test:coverage
   ```

### Development Workflow

1. **Feature Development**
   - Create feature branch
   - Implement components and logic
   - Add tests
   - Update documentation

2. **Code Quality**
   - ESLint for code linting
   - Prettier for code formatting
   - Type checking (if using TypeScript)

3. **State Management**
   - Use Redux Toolkit for global state
   - Local state for component-specific data
   - Async operations with createAsyncThunk

### Best Practices

1. **Component Design**
   - Functional components with hooks
   - Props validation
   - Error boundaries
   - Loading states

2. **State Management**
   - Immutable state updates
   - Normalized data structures
   - Optimistic updates where appropriate

3. **Performance**
   - React.memo for expensive components
   - useMemo and useCallback for optimization
   - Lazy loading for routes
   - Virtual scrolling for large lists

4. **Accessibility**
   - ARIA labels and roles
   - Keyboard navigation
   - Screen reader support
   - Color contrast compliance

### Deployment

1. **Build Production**
   ```bash
   npm run build
   ```

2. **Environment Variables**
   - Configure production API endpoints
   - Set up CDN for static assets
   - Enable compression and caching

3. **Monitoring**
   - Error tracking (Sentry)
   - Performance monitoring
   - User analytics

## 📊 Component Architecture Diagram

```
App
├── Router
│   ├── Public Routes
│   │   ├── LoginForm
│   │   └── RegisterForm
│   └── Protected Routes
│       └── Layout
│           ├── Sidebar
│           ├── Navbar
│           └── Page Components
│               ├── Dashboard
│               ├── Products
│               ├── Warehouses
│               ├── Inventory
│               ├── PurchaseOrders
│               ├── Reports
│               ├── Profile
│               └── Settings
└── Redux Store
    ├── authSlice
    ├── productSlice
    ├── warehouseSlice
    ├── inventorySlice
    ├── purchaseOrderSlice
    └── uiSlice
```

## 🔄 State Management Flow

```
User Action → Component → Dispatch Action → Redux Slice → API Call → Update State → Re-render Component
```

## 📈 Integration Test Results

### API Integration Tests
- ✅ Authentication endpoints
- ✅ Product CRUD operations
- ✅ Warehouse management
- ✅ Inventory tracking
- ✅ Purchase order workflow

### Component Integration Tests
- ✅ Form validation and submission
- ✅ Data grid functionality
- ✅ Navigation and routing
- ✅ State synchronization
- ✅ Error handling

### User Flow Tests
- ✅ Login → Dashboard navigation
- ✅ Product creation workflow
- ✅ Inventory movement tracking
- ✅ Purchase order approval process

## 🎯 Future Enhancements

1. **Real-time Updates**: WebSocket integration for live data
2. **Advanced Analytics**: Enhanced reporting and charts
3. **Mobile App**: React Native companion app
4. **Offline Support**: Service worker for offline functionality
5. **Multi-language**: Internationalization support
6. **Advanced Permissions**: Role-based access control
7. **Barcode Integration**: QR code and barcode scanning
8. **Export Features**: PDF and Excel export capabilities

---

*This documentation is maintained as part of the Inventory Management System project.* 