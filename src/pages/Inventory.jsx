import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  TextField,
  Grid,
  Card,
  CardContent,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  CircularProgress,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  TrendingUp as StockInIcon,
  TrendingDown as StockOutIcon,
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';
import { useSelector, useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  fetchInventory,
  createStockMovement,
  setCurrentPage,
  setPageSize,
} from '../store/slices/inventorySlice';
import { fetchProducts } from '../store/slices/productSlice';
import { fetchWarehouses } from '../store/slices/warehouseSlice';

const schema = yup.object().shape({
  productId: yup.number().required('Product is required'),
  warehouseId: yup.number().required('Warehouse is required'),
  quantity: yup.number().positive('Quantity must be positive').required('Quantity is required'),
  type: yup.string().required('Movement type is required'),
  reason: yup.string().required('Reason is required'),
});

const Inventory = () => {
  const dispatch = useDispatch();
  const { inventory, loading, error, totalCount, currentPage, pageSize } = useSelector((state) => state.inventory);
  const { products } = useSelector((state) => state.products);
  const { warehouses } = useSelector((state) => state.warehouses);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [warehouseFilter, setWarehouseFilter] = useState('');
  const [openMovementDialog, setOpenMovementDialog] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    dispatch(fetchInventory({ page: currentPage, limit: pageSize, search: searchTerm, warehouse: warehouseFilter }));
  }, [dispatch, currentPage, pageSize, searchTerm, warehouseFilter]);

  // Debug: Log inventory data
  useEffect(() => {
    if (inventory && inventory.length > 0) {
      console.log('Inventory data:', inventory[0]);
      console.log('Product name:', inventory[0]?.product?.name);
      console.log('Warehouse name:', inventory[0]?.warehouse?.name);
    }
  }, [inventory]);

  // Fetch products and warehouses once on component mount
  useEffect(() => {
    dispatch(fetchProducts({ page: 1, limit: 100 }));
    dispatch(fetchWarehouses({ page: 1, limit: 100 }));
  }, [dispatch]);

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleWarehouseFilter = (event) => {
    setWarehouseFilter(event.target.value);
  };

  const handleOpenMovementDialog = () => {
    setOpenMovementDialog(true);
  };

  const handleCloseMovementDialog = () => {
    setOpenMovementDialog(false);
    reset({});
  };

  const handleSubmitMovement = (data) => {
    dispatch(createStockMovement(data));
    handleCloseMovementDialog();
  };

  const columns = [
    { 
      field: 'productName', 
      headerName: 'Product', 
      width: 200,
      renderCell: (params) => {
        if (!params || !params.row || !params.row.product) return 'Unknown Product';
        return params.row.product.name || 'Unknown Product';
      },
    },
    { 
      field: 'sku', 
      headerName: 'SKU', 
      width: 120,
      renderCell: (params) => {
        if (!params || !params.row || !params.row.product) return 'N/A';
        return params.row.product.sku || 'N/A';
      },
    },
    { 
      field: 'category', 
      headerName: 'Category', 
      width: 120,
      renderCell: (params) => {
        if (!params || !params.row || !params.row.product || !params.row.product.category) return 'Uncategorized';
        return params.row.product.category.name || 'Uncategorized';
      },
    },
    { 
      field: 'productPrice', 
      headerName: 'Price', 
      width: 100,
      renderCell: (params) => {
        if (!params || !params.row || !params.row.product) return '$0.00';
        const price = params.row.product.price || 0;
        return `$${Number(price).toFixed(2)}`;
      },
    },
    { 
      field: 'warehouseName', 
      headerName: 'Warehouse', 
      width: 150,
      renderCell: (params) => {
        if (!params || !params.row || !params.row.warehouse) return 'Unknown Warehouse';
        return params.row.warehouse.name || 'Unknown Warehouse';
      },
    },
    { 
      field: 'location', 
      headerName: 'Location', 
      width: 150,
      renderCell: (params) => {
        if (!params || !params.row || !params.row.warehouse) return 'N/A';
        const warehouse = params.row.warehouse;
        return `${warehouse.city}, ${warehouse.state}`;
      },
    },
    { 
      field: 'quantity', 
      headerName: 'Total Qty', 
      width: 100,
      type: 'number',
    },
    { 
      field: 'reservedQuantity', 
      headerName: 'Reserved', 
      width: 100,
      type: 'number',
    },
    { 
      field: 'availableQuantity', 
      headerName: 'Available', 
      width: 100,
      type: 'number',
    },
    { 
      field: 'minQuantity', 
      headerName: 'Min Qty', 
      width: 100,
      renderCell: (params) => {
        if (!params || !params.row || !params.row.product) return 0;
        return params.row.product.minQuantity || 0;
      },
      type: 'number',
    },
    { 
      field: 'maxQuantity', 
      headerName: 'Max Qty', 
      width: 100,
      renderCell: (params) => {
        if (!params || !params.row || !params.row.product) return 0;
        return params.row.product.maxQuantity || 0;
      },
      type: 'number',
    },
    { 
      field: 'unitCost', 
      headerName: 'Unit Cost', 
      width: 120,
      renderCell: (params) => {
        if (!params || !params.value) return '$0.00';
        return `$${Number(params.value).toFixed(2)}`;
      },
    },
    {
      field: 'stockStatus',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => {
        if (!params || !params.value) {
          return (
            <Chip
              label="Unknown"
              color="default"
              size="small"
            />
          );
        }
        
        const status = params.value;
        let color = 'default';
        let label = status;
        
        switch (status) {
          case 'IN_STOCK':
            color = 'success';
            label = 'In Stock';
            break;
          case 'LOW_STOCK':
            color = 'warning';
            label = 'Low Stock';
            break;
          case 'OUT_OF_STOCK':
            color = 'error';
            label = 'Out of Stock';
            break;
          default:
            color = 'default';
            label = status;
        }
        
        return (
          <Chip
            label={label}
            color={color}
            size="small"
          />
        );
      },
    },
    {
      field: 'lastUpdated',
      headerName: 'Last Updated',
      width: 150,
      renderCell: (params) => {
        if (!params || !params.value) return 'N/A';
        return new Date(params.value).toLocaleDateString();
      },
    },
  ];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Inventory</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleOpenMovementDialog}
        >
          Stock Movement
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {/* Search and Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Search inventory"
                value={searchTerm}
                onChange={handleSearch}
                InputProps={{
                  startAdornment: <SearchIcon />,
                }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Warehouse Filter</InputLabel>
                <Select
                  value={warehouseFilter}
                  onChange={handleWarehouseFilter}
                  label="Warehouse Filter"
                  sx={{ minWidth: '150px' }}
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
              <Button
                fullWidth
                variant="outlined"
                startIcon={<FilterIcon />}
                onClick={() => {
                  setSearchTerm('');
                  setWarehouseFilter('');
                }}
              >
                Clear Filters
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Inventory Data Grid */}
      <Card>
        <CardContent>
          <DataGrid
            rows={inventory || []}
            columns={columns}
            loading={loading}
            pagination
            paginationMode="server"
            rowCount={totalCount}
            page={currentPage - 1}
            pageSize={pageSize}
            onPageChange={(newPage) => dispatch(setCurrentPage(newPage + 1))}
            onPageSizeChange={(newPageSize) => dispatch(setPageSize(newPageSize))}
            rowsPerPageOptions={[5, 10, 25, 50]}
            disableSelectionOnClick
            autoHeight
            getRowId={(row) => row.id}
            sx={{
              '& .MuiDataGrid-row': {
                height: '52px !important',
              },
            }}
          />
        </CardContent>
      </Card>

      {/* Stock Movement Dialog */}
      <Dialog open={openMovementDialog} onClose={handleCloseMovementDialog} maxWidth="md" fullWidth>
        <DialogTitle>Stock Movement</DialogTitle>
        <form onSubmit={handleSubmit(handleSubmitMovement)}>
          <DialogContent>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth margin="normal">
                  <InputLabel>Product</InputLabel>
                  <Select
                    {...register('productId')}
                    label="Product"
                    error={!!errors.productId}
                  >
                    {(products || []).map((product) => (
                      <MenuItem key={product.id} value={product.id}>
                        {product.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth margin="normal">
                  <InputLabel>Warehouse</InputLabel>
                  <Select
                    {...register('warehouseId')}
                    label="Warehouse"
                    error={!!errors.warehouseId}
                  >
                    {(warehouses || []).map((warehouse) => (
                      <MenuItem key={warehouse.id} value={warehouse.id}>
                        {warehouse.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  {...register('quantity')}
                  fullWidth
                  label="Quantity"
                  type="number"
                  margin="normal"
                  error={!!errors.quantity}
                  helperText={errors.quantity?.message}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth margin="normal">
                  <InputLabel>Movement Type</InputLabel>
                  <Select
                    {...register('type')}
                    label="Movement Type"
                    error={!!errors.type}
                    sx={{ minWidth: '200px' }}
                  >
                    <MenuItem value="IN">Stock In</MenuItem>
                    <MenuItem value="OUT">Stock Out</MenuItem>
                    <MenuItem value="ADJUSTMENT">Adjustment</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  {...register('reason')}
                  fullWidth
                  label="Reason"
                  margin="normal"
                  multiline
                  rows={3}
                  error={!!errors.reason}
                  helperText={errors.reason?.message}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseMovementDialog}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? <CircularProgress size={20} /> : 'Create Movement'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};

export default Inventory; 