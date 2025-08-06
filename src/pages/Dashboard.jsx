import React, { useEffect, useState } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
  useTheme,
  CircularProgress,
  Skeleton,
  Avatar,
  LinearProgress,
  IconButton,
  Tooltip,
  Divider,
} from '@mui/material';
import {
  Inventory as InventoryIcon,
  Warehouse as WarehouseIcon,
  ShoppingCart as PurchaseOrderIcon,
  TrendingUp as TrendingUpIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon,
  Schedule as ScheduleIcon,
  Visibility as VisibilityIcon,
  ArrowUpward as ArrowUpwardIcon,
  ArrowDownward as ArrowDownwardIcon,
  MoreVert as MoreVertIcon,
  Notifications as NotificationsIcon,
  Assessment as AssessmentIcon,
  LocalShipping as ShippingIcon,
} from '@mui/icons-material';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '../store/slices/productSlice';
import { fetchWarehouses } from '../store/slices/warehouseSlice';
import { fetchInventory } from '../store/slices/inventorySlice';
import { fetchPurchaseOrders } from '../store/slices/purchaseOrderSlice';
import { getLowStockAlerts } from '../store/slices/inventorySlice';

const Dashboard = () => {
  const theme = useTheme();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(true);
  
  const { products, totalCount: productCount, loading: productsLoading } = useSelector((state) => state.products);
  const { warehouses, totalCount: warehouseCount, loading: warehousesLoading } = useSelector((state) => state.warehouses);
  const { inventory, lowStockAlerts, loading: inventoryLoading } = useSelector((state) => state.inventory);
  const { purchaseOrders, totalCount: purchaseOrderCount, loading: purchaseOrdersLoading } = useSelector((state) => state.purchaseOrders);

  useEffect(() => {
    const fetchDashboardData = async () => {
      setIsLoading(true);
      try {
        await Promise.all([
          dispatch(fetchProducts({ page: 1, limit: 5 })),
          dispatch(fetchWarehouses({ page: 1, limit: 5 })),
          dispatch(fetchInventory({ page: 1, limit: 10 })),
          dispatch(fetchPurchaseOrders({ page: 1, limit: 5 })),
          dispatch(getLowStockAlerts()),
        ]);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, [dispatch]);

  // Check if any individual data is still loading
  const isDataLoading = productsLoading || warehousesLoading || inventoryLoading || purchaseOrdersLoading;

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved':
        return 'success';
      case 'pending':
        return 'warning';
      case 'rejected':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved':
        return <CheckCircleIcon color="success" />;
      case 'pending':
        return <ScheduleIcon color="warning" />;
      case 'rejected':
        return <WarningIcon color="error" />;
      default:
        return <ScheduleIcon />;
    }
  };

  const StatCard = ({ title, value, icon, color, trend, subtitle }) => (
    <Card
      sx={{
        height: '100%',
        background: `linear-gradient(135deg, ${color}15 0%, ${color}08 100%)`,
        border: `1px solid ${color}20`,
        borderRadius: 3,
        transition: 'all 0.3s ease-in-out',
        position: 'relative',
        overflow: 'hidden',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: `0 8px 25px ${color}25`,
          '& .stat-icon': {
            transform: 'scale(1.1)',
          },
        },
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: `linear-gradient(90deg, ${color} 0%, ${color}80 100%)`,
        },
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Box sx={{ flex: 1 }}>
            <Typography 
              variant="body2" 
              color="text.secondary" 
              sx={{ 
                fontWeight: 500, 
                textTransform: 'uppercase',
                letterSpacing: '0.5px',
                fontSize: '0.75rem',
              }}
            >
              {title}
            </Typography>
            <Typography 
              variant="h3" 
              sx={{ 
                fontWeight: 700, 
                color: color,
                mt: 1,
                fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' },
              }}
            >
              {value}
            </Typography>
            {subtitle && (
              <Typography 
                variant="body2" 
                color="text.secondary"
                sx={{ mt: 0.5, fontSize: '0.875rem' }}
              >
                {subtitle}
              </Typography>
            )}
          </Box>
          <Box
            className="stat-icon"
            sx={{
              width: 60,
              height: 60,
              borderRadius: 2,
              background: `linear-gradient(135deg, ${color} 0%, ${color}80 100%)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'transform 0.3s ease-in-out',
              boxShadow: `0 4px 12px ${color}30`,
            }}
          >
            {icon}
          </Box>
        </Box>
        {trend && (
          <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
            {trend > 0 ? (
              <ArrowUpwardIcon sx={{ color: 'success.main', fontSize: 16, mr: 0.5 }} />
            ) : (
              <ArrowDownwardIcon sx={{ color: 'error.main', fontSize: 16, mr: 0.5 }} />
            )}
            <Typography 
              variant="caption" 
              sx={{ 
                color: trend > 0 ? 'success.main' : 'error.main',
                fontWeight: 600,
              }}
            >
              {Math.abs(trend)}% from last month
            </Typography>
          </Box>
        )}
      </CardContent>
    </Card>
  );

  const ActivityCard = ({ title, children, icon, color }) => (
    <Paper
      sx={{
        p: 3,
        height: '100%',
        borderRadius: 3,
        background: 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(0, 0, 0, 0.05)',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        transition: 'all 0.3s ease-in-out',
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
        <Avatar
          sx={{
            background: `linear-gradient(135deg, ${color} 0%, ${color}80 100%)`,
            mr: 2,
            width: 40,
            height: 40,
          }}
        >
          {icon}
        </Avatar>
        <Typography variant="h6" sx={{ fontWeight: 600, flex: 1 }}>
          {title}
        </Typography>
        <IconButton size="small">
          <MoreVertIcon />
        </IconButton>
      </Box>
      {children}
    </Paper>
  );

  return (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        maxWidth: '100%',
        mx: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 3,
        overflow: 'auto',
        backgroundColor: 'background.default',
        p: { xs: 2, sm: 3, md: 4 },
        pb: 4,
      }}
    >
      {/* Header Section */}
      <Box sx={{ mb: 2 }}>
        <Typography 
          variant="h3" 
          sx={{
            fontWeight: 700,
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontSize: { xs: '1.75rem', sm: '2.25rem', md: '2.5rem' },
            mb: 1,
          }}
        >
          Welcome back! 👋
        </Typography>
        <Typography 
          variant="body1" 
          color="text.secondary"
          sx={{ fontSize: '1.1rem' }}
        >
          Here's what's happening with your business today
        </Typography>
      </Box>

      {/* Loading State */}
      {(isLoading || isDataLoading) ? (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Grid container spacing={3}>
            {[1, 2, 3, 4].map((item) => (
              <Grid item xs={6} sm={3} key={item}>
                <Card>
                  <CardContent>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <Box sx={{ flex: 1 }}>
                        <Skeleton variant="text" width="60%" height={20} />
                        <Skeleton variant="text" width="40%" height={40} sx={{ mt: 1 }} />
                      </Box>
                      <Skeleton variant="circular" width={40} height={40} />
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      ) : (
        <>
          {/* Overview Cards */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={6} sm={3}>
              <StatCard
                title="Total Products"
                value={productCount || 0}
                icon={<InventoryIcon sx={{ color: 'white', fontSize: 28 }} />}
                color="#6366f1"
                trend={12}
                subtitle="Active inventory items"
              />
            </Grid>
            <Grid item xs={6} sm={3}>
              <StatCard
                title="Warehouses"
                value={warehouseCount || 0}
                icon={<WarehouseIcon sx={{ color: 'white', fontSize: 28 }} />}
                color="#8b5cf6"
                trend={8}
                subtitle="Storage locations"
              />
            </Grid>
            <Grid item xs={6} sm={3}>
              <StatCard
                title="Purchase Orders"
                value={purchaseOrderCount || 0}
                icon={<PurchaseOrderIcon sx={{ color: 'white', fontSize: 28 }} />}
                color="#3b82f6"
                trend={-3}
                subtitle="Pending & completed"
              />
            </Grid>
            <Grid item xs={6} sm={3}>
              <StatCard
                title="Low Stock Alerts"
                value={lowStockAlerts?.length || 0}
                icon={<WarningIcon sx={{ color: 'white', fontSize: 28 }} />}
                color="#f59e0b"
                trend={15}
                subtitle="Requires attention"
              />
            </Grid>
          </Grid>

          {/* Charts and Analytics Row */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12} md={8}>
              <Paper
                sx={{
                  p: 3,
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(139, 92, 246, 0.05) 100%)',
                  border: '1px solid rgba(99, 102, 241, 0.1)',
                  height: 300,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                }}
              >
                <AssessmentIcon sx={{ fontSize: 60, color: 'primary.main', mb: 2, opacity: 0.3 }} />
                <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
                  Analytics Dashboard
                </Typography>
                <Typography variant="body2" color="text.secondary" align="center">
                  Advanced charts and analytics coming soon
                </Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper
                sx={{
                  p: 3,
                  borderRadius: 3,
                  background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.05) 0%, rgba(52, 211, 153, 0.05) 100%)',
                  border: '1px solid rgba(16, 185, 129, 0.1)',
                  height: 300,
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                  System Health
                </Typography>
                <Box sx={{ mb: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">Performance</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>98%</Typography>
                  </Box>
                  <LinearProgress 
                    variant="determinate" 
                    value={98} 
                    sx={{ 
                      height: 8, 
                      borderRadius: 4,
                      backgroundColor: 'rgba(16, 185, 129, 0.2)',
                      '& .MuiLinearProgress-bar': {
                        background: 'linear-gradient(90deg, #10b981 0%, #34d399 100%)',
                        borderRadius: 4,
                      },
                    }} 
                  />
                </Box>
                <Box sx={{ mb: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">Uptime</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>99.9%</Typography>
                  </Box>
                  <LinearProgress 
                    variant="determinate" 
                    value={99.9} 
                    sx={{ 
                      height: 8, 
                      borderRadius: 4,
                      backgroundColor: 'rgba(59, 130, 246, 0.2)',
                      '& .MuiLinearProgress-bar': {
                        background: 'linear-gradient(90deg, #3b82f6 0%, #60a5fa 100%)',
                        borderRadius: 4,
                      },
                    }} 
                  />
                </Box>
                <Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">Storage</Typography>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>75%</Typography>
                  </Box>
                  <LinearProgress 
                    variant="determinate" 
                    value={75} 
                    sx={{ 
                      height: 8, 
                      borderRadius: 4,
                      backgroundColor: 'rgba(245, 158, 11, 0.2)',
                      '& .MuiLinearProgress-bar': {
                        background: 'linear-gradient(90deg, #f59e0b 0%, #fbbf24 100%)',
                        borderRadius: 4,
                      },
                    }} 
                  />
                </Box>
              </Paper>
            </Grid>
          </Grid>

          {/* Recent Activity and Alerts */}
          <Grid container spacing={3}>
            {/* Recent Purchase Orders */}
            <Grid item xs={12} lg={6}>
              <ActivityCard 
                title="Recent Purchase Orders" 
                icon={<PurchaseOrderIcon />} 
                color="#3b82f6"
              >
                <List sx={{ p: 0 }}>
                  {(purchaseOrders || []).slice(0, 5).map((order, index) => (
                    <React.Fragment key={order.id}>
                      <ListItem 
                        sx={{ 
                          px: 0, 
                          py: 1.5,
                          '&:hover': {
                            backgroundColor: 'rgba(59, 130, 246, 0.05)',
                            borderRadius: 1,
                          },
                        }}
                      >
                        <ListItemIcon sx={{ minWidth: 40 }}>
                          {getStatusIcon(order.status)}
                        </ListItemIcon>
                        <ListItemText
                          primary={
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {order.poNumber ? `PO-${order.poNumber}` : 'Purchase Order'}
                            </Typography>
                          }
                          secondary={
                            <Typography variant="caption" color="text.secondary">
                              {order.supplier?.name || 'Unknown Supplier'} • ${order.totalAmount ? Number(order.totalAmount).toFixed(2) : '0.00'}
                            </Typography>
                          }
                        />
                        <Chip
                          label={order.status}
                          color={getStatusColor(order.status)}
                          size="small"
                          sx={{ 
                            fontWeight: 600,
                            textTransform: 'capitalize',
                          }}
                        />
                      </ListItem>
                      {index < Math.min(purchaseOrders?.length || 0, 5) - 1 && (
                        <Divider sx={{ mx: 2 }} />
                      )}
                    </React.Fragment>
                  ))}
                  {(!purchaseOrders || purchaseOrders.length === 0) && (
                    <Box sx={{ textAlign: 'center', py: 4 }}>
                      <PurchaseOrderIcon sx={{ fontSize: 48, color: 'text.secondary', opacity: 0.5, mb: 2 }} />
                      <Typography variant="body2" color="text.secondary">
                        No purchase orders yet
                      </Typography>
                    </Box>
                  )}
                </List>
              </ActivityCard>
            </Grid>

            {/* Low Stock Alerts */}
            <Grid item xs={12} lg={6}>
              <ActivityCard 
                title="Low Stock Alerts" 
                icon={<WarningIcon />} 
                color="#f59e0b"
              >
                <List sx={{ p: 0 }}>
                  {(lowStockAlerts || []).slice(0, 5).map((alert, index) => (
                    <React.Fragment key={alert.id}>
                      <ListItem 
                        sx={{ 
                          px: 0, 
                          py: 1.5,
                          '&:hover': {
                            backgroundColor: 'rgba(245, 158, 11, 0.05)',
                            borderRadius: 1,
                          },
                        }}
                      >
                        <ListItemIcon sx={{ minWidth: 40 }}>
                          <WarningIcon color="warning" />
                        </ListItemIcon>
                        <ListItemText
                          primary={
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                              {alert.product?.name || 'Unknown Product'}
                            </Typography>
                          }
                          secondary={
                            <Typography variant="caption" color="text.secondary">
                              Current: {alert.currentQuantity || 0} • Min: {alert.minQuantity || 0} • {alert.warehouse?.name || 'Unknown Warehouse'}
                            </Typography>
                          }
                        />
                        <Chip
                          label={alert.currentQuantity === 0 ? 'Out of Stock' : 'Low Stock'}
                          color={alert.currentQuantity === 0 ? 'error' : 'warning'}
                          size="small"
                          sx={{ 
                            fontWeight: 600,
                          }}
                        />
                      </ListItem>
                      {index < Math.min(lowStockAlerts?.length || 0, 5) - 1 && (
                        <Divider sx={{ mx: 2 }} />
                      )}
                    </React.Fragment>
                  ))}
                  {(!lowStockAlerts || lowStockAlerts.length === 0) && (
                    <Box sx={{ textAlign: 'center', py: 4 }}>
                      <CheckCircleIcon sx={{ fontSize: 48, color: 'success.main', opacity: 0.5, mb: 2 }} />
                      <Typography variant="body2" color="text.secondary">
                        All stock levels are healthy
                      </Typography>
                    </Box>
                  )}
                </List>
              </ActivityCard>
            </Grid>
          </Grid>
        </>
      )}
    </Box>
  );
};

export default Dashboard; 
 