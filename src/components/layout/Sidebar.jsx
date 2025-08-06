import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
  Typography,
  useTheme,
  Avatar,
  Chip,
  Collapse,
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  Inventory as InventoryIcon,
  Warehouse as WarehouseIcon,
  ShoppingCart as PurchaseOrderIcon,
  Assessment as ReportsIcon,
  Person as ProfileIcon,
  Logout as LogoutIcon,
  ExpandLess,
  ExpandMore,
  Home as HomeIcon,
  Analytics as AnalyticsIcon,
  Settings as SettingsIcon,
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../store/slices/authSlice';

const menuItems = [
  { 
    text: 'Dashboard', 
    icon: <DashboardIcon />, 
    path: '/dashboard',
    color: '#6366f1'
  },
  { 
    text: 'Products', 
    icon: <InventoryIcon />, 
    path: '/products',
    color: '#8b5cf6'
  },
  { 
    text: 'Warehouses', 
    icon: <WarehouseIcon />, 
    path: '/warehouses',
    color: '#3b82f6'
  },
  { 
    text: 'Inventory', 
    icon: <InventoryIcon />, 
    path: '/inventory',
    color: '#10b981'
  },
  { 
    text: 'Purchase Orders', 
    icon: <PurchaseOrderIcon />, 
    path: '/purchase-orders',
    color: '#f59e0b'
  },
  { 
    text: 'Reports', 
    icon: <ReportsIcon />, 
    path: '/reports',
    color: '#ef4444'
  },
];

const bottomMenuItems = [
  { 
    text: 'Profile', 
    icon: <ProfileIcon />, 
    path: '/profile',
    color: '#6366f1'
  },
];

const Sidebar = ({ open, onClose, width = 240 }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);

  const handleNavigation = (path) => {
    navigate(path);
    if (window.innerWidth < theme.breakpoints.values.md) {
      onClose();
    }
  };

  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap();
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
      // Even if logout fails, clear local state and redirect
      navigate('/login');
    }
  };

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <Drawer
      variant="persistent"
      anchor="left"
      open={open}
      sx={{
        width: open ? width : 0,
        flexShrink: 0,
        '& .MuiDrawer-paper': {
          width,
          boxSizing: 'border-box',
          background: 'linear-gradient(180deg, #ffffff 0%, #f8fafc 100%)',
          borderRight: '1px solid rgba(0, 0, 0, 0.05)',
          boxShadow: '4px 0 6px -1px rgba(0, 0, 0, 0.1)',
          overflow: 'hidden',
        },
      }}
    >
      {/* Header Section */}
      <Box 
        sx={{ 
          p: 3, 
          pb: 2,
          background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at top right, rgba(255,255,255,0.1) 0%, transparent 70%)',
            zIndex: 0,
          },
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Avatar
              sx={{
                width: 40,
                height: 40,
                background: 'linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)',
                color: '#6366f1',
                mr: 2,
                border: '2px solid rgba(255, 255, 255, 0.3)',
              }}
            >
              <HomeIcon />
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography 
                variant="h6" 
                sx={{ 
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontSize: '1.1rem',
                }}
              >
                Enterprise Hub
              </Typography>
              <Chip
                label="v2.0"
                size="small"
                sx={{
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  color: 'white',
                  fontWeight: 600,
                  fontSize: '0.7rem',
                  height: 18,
                  mt: 0.5,
                }}
              />
            </Box>
          </Box>
          
          {user && (
            <Box sx={{ 
              p: 2, 
              backgroundColor: 'rgba(255, 255, 255, 0.1)', 
              borderRadius: 2,
              border: '1px solid rgba(255, 255, 255, 0.2)',
            }}>
              <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.5 }}>
                Welcome back,
              </Typography>
              <Typography variant="body1" sx={{ fontWeight: 700 }}>
                {user.name}
              </Typography>
              <Typography variant="caption" sx={{ opacity: 0.8 }}>
                {user.role || 'User'}
              </Typography>
            </Box>
          )}
        </Box>
      </Box>

      <Divider />

      {/* Navigation Menu */}
      <Box sx={{ flex: 1, overflow: 'auto', py: 1 }}>
        <List sx={{ p: 0 }}>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => handleNavigation(item.path)}
                selected={isActive(item.path)}
                sx={{
                  mx: 1,
                  borderRadius: 2,
                  minHeight: 48,
                  '&.Mui-selected': {
                    background: `linear-gradient(135deg, ${item.color}15 0%, ${item.color}08 100%)`,
                    border: `1px solid ${item.color}30`,
                    '&:hover': {
                      background: `linear-gradient(135deg, ${item.color}20 0%, ${item.color}12 100%)`,
                    },
                    '& .MuiListItemIcon-root': {
                      color: item.color,
                    },
                    '& .MuiListItemText-primary': {
                      color: item.color,
                      fontWeight: 600,
                    },
                  },
                  '&:hover': {
                    background: 'rgba(99, 102, 241, 0.05)',
                    '& .MuiListItemIcon-root': {
                      color: item.color,
                    },
                  },
                  transition: 'all 0.2s ease-in-out',
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 40,
                    color: isActive(item.path) ? item.color : 'text.secondary',
                    transition: 'color 0.2s ease-in-out',
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  sx={{
                    '& .MuiListItemText-primary': {
                      fontWeight: isActive(item.path) ? 600 : 500,
                      fontSize: '0.9rem',
                      transition: 'all 0.2s ease-in-out',
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>

      <Divider />

      {/* Bottom Menu */}
      <Box sx={{ p: 1 }}>
        <List sx={{ p: 0 }}>
          {bottomMenuItems.map((item) => (
            <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={() => handleNavigation(item.path)}
                selected={isActive(item.path)}
                sx={{
                  mx: 1,
                  borderRadius: 2,
                  minHeight: 48,
                  '&.Mui-selected': {
                    background: `linear-gradient(135deg, ${item.color}15 0%, ${item.color}08 100%)`,
                    border: `1px solid ${item.color}30`,
                    '&:hover': {
                      background: `linear-gradient(135deg, ${item.color}20 0%, ${item.color}12 100%)`,
                    },
                    '& .MuiListItemIcon-root': {
                      color: item.color,
                    },
                    '& .MuiListItemText-primary': {
                      color: item.color,
                      fontWeight: 600,
                    },
                  },
                  '&:hover': {
                    background: 'rgba(99, 102, 241, 0.05)',
                    '& .MuiListItemIcon-root': {
                      color: item.color,
                    },
                  },
                  transition: 'all 0.2s ease-in-out',
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 40,
                    color: isActive(item.path) ? item.color : 'text.secondary',
                    transition: 'color 0.2s ease-in-out',
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.text}
                  sx={{
                    '& .MuiListItemText-primary': {
                      fontWeight: isActive(item.path) ? 600 : 500,
                      fontSize: '0.9rem',
                      transition: 'all 0.2s ease-in-out',
                    },
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
          
          {/* Logout Button */}
          <ListItem disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              onClick={handleLogout}
              sx={{
                mx: 1,
                borderRadius: 2,
                minHeight: 48,
                '&:hover': {
                  background: 'rgba(239, 68, 68, 0.1)',
                  '& .MuiListItemIcon-root': {
                    color: '#ef4444',
                  },
                  '& .MuiListItemText-primary': {
                    color: '#ef4444',
                  },
                },
                transition: 'all 0.2s ease-in-out',
              }}
            >
              <ListItemIcon
                sx={{
                  minWidth: 40,
                  color: 'text.secondary',
                  transition: 'color 0.2s ease-in-out',
                }}
              >
                <LogoutIcon />
              </ListItemIcon>
              <ListItemText
                primary="Logout"
                sx={{
                  '& .MuiListItemText-primary': {
                    fontWeight: 500,
                    fontSize: '0.9rem',
                    transition: 'all 0.2s ease-in-out',
                  },
                }}
              />
            </ListItemButton>
          </ListItem>
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar; 