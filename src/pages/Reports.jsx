import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Chip,
  IconButton,
  Tooltip,
  Alert,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper as MuiPaper,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  Inventory as InventoryIcon,
  Warehouse as WarehouseIcon,
  ShoppingCart as PurchaseOrderIcon,
  Warning as WarningIcon,
  Download as DownloadIcon,
  Refresh as RefreshIcon,
  FilterList as FilterIcon,
  CalendarToday as CalendarIcon,
} from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { fetchProducts } from '../store/slices/productSlice';
import { fetchWarehouses } from '../store/slices/warehouseSlice';
import { fetchInventory } from '../store/slices/inventorySlice';
import { fetchPurchaseOrders } from '../store/slices/purchaseOrderSlice';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

const Reports = () => {
  const dispatch = useDispatch();
  const { products } = useSelector((state) => state.products);
  const { warehouses } = useSelector((state) => state.warehouses);
  const { inventory } = useSelector((state) => state.inventory);
  const { purchaseOrders } = useSelector((state) => state.purchaseOrders);

  const [dateRange, setDateRange] = useState('30');
  const [warehouseFilter, setWarehouseFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    // Fetch all data for reports
    Promise.all([
      dispatch(fetchProducts({ page: 1, limit: 1000 })),
      dispatch(fetchWarehouses({ page: 1, limit: 1000 })),
      dispatch(fetchInventory({ page: 1, limit: 1000 })),
      dispatch(fetchPurchaseOrders({ page: 1, limit: 1000 })),
    ]).finally(() => setLoading(false));
  }, [dispatch]);

  // Calculate metrics
  const calculateMetrics = () => {
    const totalProducts = products?.length || 0;
    const totalWarehouses = warehouses?.length || 0;
    const totalInventory = inventory?.length || 0;
    const totalPurchaseOrders = purchaseOrders?.length || 0;

    const lowStockItems = inventory?.filter(item => 
      item.quantity <= (item.product?.minQuantity || 0)
    ).length || 0;

    const outOfStockItems = inventory?.filter(item => 
      item.quantity === 0
    ).length || 0;

    const pendingOrders = purchaseOrders?.filter(order => 
      order.status === 'PENDING'
    ).length || 0;

    const totalInventoryValue = inventory?.reduce((sum, item) => {
      return sum + (item.quantity * (item.unitCost || 0));
    }, 0) || 0;

    return {
      totalProducts,
      totalWarehouses,
      totalInventory,
      totalPurchaseOrders,
      lowStockItems,
      outOfStockItems,
      pendingOrders,
      totalInventoryValue,
    };
  };

  // Generate chart data
  const generateChartData = () => {
    const metrics = calculateMetrics();

    // Inventory by warehouse
    const inventoryByWarehouse = warehouses?.map(warehouse => {
      const warehouseInventory = inventory?.filter(item => 
        item.warehouse?.id === warehouse.id
      ) || [];
      
      const totalQuantity = warehouseInventory.reduce((sum, item) => sum + item.quantity, 0);
      const totalValue = warehouseInventory.reduce((sum, item) => 
        sum + (item.quantity * (item.unitCost || 0)), 0
      );

      return {
        name: warehouse.name,
        quantity: totalQuantity,
        value: totalValue,
        items: warehouseInventory.length,
      };
    }) || [];

    // Products by category
    const productsByCategory = products?.reduce((acc, product) => {
      const category = product.category?.name || 'Uncategorized';
      acc[category] = (acc[category] || 0) + 1;
      return acc;
    }, {}) || {};

    const categoryData = Object.entries(productsByCategory).map(([category, count]) => ({
      name: category,
      value: count,
    }));

    // Stock status distribution
    const stockStatusData = [
      { name: 'In Stock', value: inventory?.filter(item => item.quantity > 0).length || 0 },
      { name: 'Low Stock', value: metrics.lowStockItems },
      { name: 'Out of Stock', value: metrics.outOfStockItems },
    ];

    // Purchase orders by status
    const orderStatusData = purchaseOrders?.reduce((acc, order) => {
      acc[order.status] = (acc[order.status] || 0) + 1;
      return acc;
    }, {}) || {};

    const statusData = Object.entries(orderStatusData).map(([status, count]) => ({
      name: status,
      value: count,
    }));

    // Monthly trends (mock data for demonstration)
    const monthlyTrends = [
      { month: 'Jan', inventory: 1200, orders: 45, value: 85000 },
      { month: 'Feb', inventory: 1350, orders: 52, value: 92000 },
      { month: 'Mar', inventory: 1100, orders: 38, value: 78000 },
      { month: 'Apr', inventory: 1400, orders: 61, value: 95000 },
      { month: 'May', inventory: 1250, orders: 48, value: 88000 },
      { month: 'Jun', inventory: 1600, orders: 67, value: 105000 },
    ];

    return {
      inventoryByWarehouse,
      categoryData,
      stockStatusData,
      statusData,
      monthlyTrends,
    };
  };

  // Top performing products
  const getTopProducts = () => {
    return inventory
      ?.filter(item => item.quantity > 0)
      ?.sort((a, b) => (b.quantity * (b.unitCost || 0)) - (a.quantity * (a.unitCost || 0)))
      ?.slice(0, 10)
      ?.map(item => ({
        name: item.product?.name || 'Unknown',
        quantity: item.quantity,
        value: item.quantity * (item.unitCost || 0),
        warehouse: item.warehouse?.name || 'Unknown',
      })) || [];
  };

  // Low stock alerts
  const getLowStockAlerts = () => {
    return inventory
      ?.filter(item => item.quantity <= (item.product?.minQuantity || 0))
      ?.map(item => ({
        product: item.product?.name || 'Unknown',
        currentQuantity: item.quantity,
        minQuantity: item.product?.minQuantity || 0,
        warehouse: item.warehouse?.name || 'Unknown',
        status: item.quantity === 0 ? 'Out of Stock' : 'Low Stock',
      })) || [];
  };

  const metrics = calculateMetrics();
  const chartData = generateChartData();
  const topProducts = getTopProducts();
  const lowStockAlerts = getLowStockAlerts();

  const handleExport = (type) => {
    // Mock export functionality
    console.log(`Exporting ${type} report...`);
    // In a real implementation, this would generate and download a file
  };

  const handleRefresh = () => {
    setLoading(true);
    Promise.all([
      dispatch(fetchProducts({ page: 1, limit: 1000 })),
      dispatch(fetchWarehouses({ page: 1, limit: 1000 })),
      dispatch(fetchInventory({ page: 1, limit: 1000 })),
      dispatch(fetchPurchaseOrders({ page: 1, limit: 1000 })),
    ]).finally(() => setLoading(false));
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Reports & Analytics</Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={handleRefresh}
          >
            Refresh
          </Button>
          <Button
            variant="contained"
            startIcon={<DownloadIcon />}
            onClick={() => handleExport('comprehensive')}
          >
            Export Report
          </Button>
        </Box>
      </Box>

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={3}>
              <FormControl>
                <InputLabel>Date Range</InputLabel>
                <Select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  label="Date Range"
                  sx={{ minWidth: 200 }}
                >
                  <MenuItem value="7">Last 7 Days</MenuItem>
                  <MenuItem value="30">Last 30 Days</MenuItem>
                  <MenuItem value="90">Last 90 Days</MenuItem>
                  <MenuItem value="365">Last Year</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl>
                <InputLabel>Warehouse</InputLabel>
                <Select
                  value={warehouseFilter}
                  onChange={(e) => setWarehouseFilter(e.target.value)}
                  label="Warehouse"
                  sx={{ minWidth: 200 }}
                >
                  <MenuItem value="">All Warehouses</MenuItem>
                  {(warehouses || []).map((warehouse) => (
                    <MenuItem key={warehouse.id} value={warehouse.id}>
                      {warehouse.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl>
                <InputLabel>Category</InputLabel>
                <Select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  label="Category"
                  sx={{ minWidth: 200 }}
                >
                  <MenuItem value="">All Categories</MenuItem>
                  <MenuItem value="electronics">Electronics</MenuItem>
                  <MenuItem value="clothing">Clothing</MenuItem>
                  <MenuItem value="books">Books</MenuItem>
                  <MenuItem value="home">Home & Garden</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={3}>
              <Button
                variant="outlined"
                startIcon={<FilterIcon />}
                onClick={() => {
                  setWarehouseFilter('');
                  setCategoryFilter('');
                }}
                sx={{ minWidth: 200 }}
              >
                Clear Filters
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography color="textSecondary" gutterBottom>
                    Total Products
                  </Typography>
                  <Typography variant="h4">
                    {metrics.totalProducts}
                  </Typography>
                </Box>
                <InventoryIcon sx={{ fontSize: 40, color: 'primary.main' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography color="textSecondary" gutterBottom>
                    Total Warehouses
                  </Typography>
                  <Typography variant="h4">
                    {metrics.totalWarehouses}
                  </Typography>
                </Box>
                <WarehouseIcon sx={{ fontSize: 40, color: 'secondary.main' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography color="textSecondary" gutterBottom>
                    Inventory Value
                  </Typography>
                  <Typography variant="h4">
                    ${metrics.totalInventoryValue.toLocaleString()}
                  </Typography>
                </Box>
                <TrendingUpIcon sx={{ fontSize: 40, color: 'success.main' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <Box>
                  <Typography color="textSecondary" gutterBottom>
                    Pending Orders
                  </Typography>
                  <Typography variant="h4">
                    {metrics.pendingOrders}
                  </Typography>
                </Box>
                <PurchaseOrderIcon sx={{ fontSize: 40, color: 'warning.main' }} />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts Row 1 */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Inventory by Warehouse
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={chartData.inventoryByWarehouse}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <RechartsTooltip />
                  <Legend />
                  <Bar dataKey="quantity" fill="#8884d8" name="Quantity" />
                  <Bar dataKey="items" fill="#82ca9d" name="Items" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Products by Category
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={chartData.categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {chartData.categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts Row 2 */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Stock Status Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={chartData.stockStatusData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {chartData.stockStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Monthly Trends
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={chartData.monthlyTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <RechartsTooltip />
                  <Legend />
                  <Line type="monotone" dataKey="inventory" stroke="#8884d8" name="Inventory" />
                  <Line type="monotone" dataKey="orders" stroke="#82ca9d" name="Orders" />
                  <Line type="monotone" dataKey="value" stroke="#ffc658" name="Value" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Tables Row */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6">
                  Top Performing Products
                </Typography>
                <Tooltip title="Export">
                  <IconButton onClick={() => handleExport('top-products')}>
                    <DownloadIcon />
                  </IconButton>
                </Tooltip>
              </Box>
              <TableContainer component={MuiPaper}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Product</TableCell>
                      <TableCell align="right">Quantity</TableCell>
                      <TableCell align="right">Value</TableCell>
                      <TableCell>Warehouse</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {topProducts.map((product, index) => (
                      <TableRow key={index}>
                        <TableCell>{product.name}</TableCell>
                        <TableCell align="right">{product.quantity}</TableCell>
                        <TableCell align="right">${product.value.toLocaleString()}</TableCell>
                        <TableCell>{product.warehouse}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6">
                  Low Stock Alerts
                </Typography>
                <Tooltip title="Export">
                  <IconButton onClick={() => handleExport('low-stock')}>
                    <DownloadIcon />
                  </IconButton>
                </Tooltip>
              </Box>
              <TableContainer component={MuiPaper}>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Product</TableCell>
                      <TableCell align="right">Current</TableCell>
                      <TableCell align="right">Min</TableCell>
                      <TableCell>Warehouse</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {lowStockAlerts.map((alert, index) => (
                      <TableRow key={index}>
                        <TableCell>{alert.product}</TableCell>
                        <TableCell align="right">{alert.currentQuantity}</TableCell>
                        <TableCell align="right">{alert.minQuantity}</TableCell>
                        <TableCell>{alert.warehouse}</TableCell>
                        <TableCell>
                          <Chip
                            label={alert.status}
                            color={alert.status === 'Out of Stock' ? 'error' : 'warning'}
                            size="small"
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mt: 3 }}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Inventory Summary
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography>Total Items:</Typography>
                  <Typography variant="body2">{metrics.totalInventory}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography>Low Stock Items:</Typography>
                  <Typography variant="body2" color="warning.main">
                    {metrics.lowStockItems}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography>Out of Stock:</Typography>
                  <Typography variant="body2" color="error.main">
                    {metrics.outOfStockItems}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography>Total Value:</Typography>
                  <Typography variant="body2" color="success.main">
                    ${metrics.totalInventoryValue.toLocaleString()}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Purchase Orders Summary
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography>Total Orders:</Typography>
                  <Typography variant="body2">{metrics.totalPurchaseOrders}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography>Pending:</Typography>
                  <Typography variant="body2" color="warning.main">
                    {metrics.pendingOrders}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography>Approved:</Typography>
                  <Typography variant="body2" color="success.main">
                    {purchaseOrders?.filter(o => o.status === 'APPROVED').length || 0}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography>Delivered:</Typography>
                  <Typography variant="body2" color="info.main">
                    {purchaseOrders?.filter(o => o.status === 'DELIVERED').length || 0}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Quick Actions
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => handleExport('inventory')}
                  startIcon={<DownloadIcon />}
                >
                  Export Inventory Report
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => handleExport('purchase-orders')}
                  startIcon={<DownloadIcon />}
                >
                  Export Purchase Orders
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => handleExport('low-stock')}
                  startIcon={<WarningIcon />}
                >
                  Export Low Stock Report
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => handleExport('analytics')}
                  startIcon={<TrendingUpIcon />}
                >
                  Export Analytics
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Reports; 