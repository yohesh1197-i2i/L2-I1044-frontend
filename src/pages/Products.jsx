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
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';
import { useSelector, useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
  setCurrentPage,
  setPageSize,
} from '../store/slices/productSlice';

const schema = yup.object().shape({
  name: yup.string().required('Product name is required'),
  sku: yup.string().required('SKU is required'),
  description: yup.string(),
  category: yup.string().required('Category is required'),
  price: yup.number().positive('Price must be positive').required('Price is required'),
  cost: yup.number().positive('Cost must be positive').required('Cost is required'),
  minQuantity: yup.number().min(0, 'Minimum quantity must be 0 or greater').required('Minimum quantity is required'),
  maxQuantity: yup.number().min(0, 'Maximum quantity must be 0 or greater').required('Maximum quantity is required'),
});

const Products = () => {
  const dispatch = useDispatch();
  const { products, loading, error, totalCount, currentPage, pageSize } = useSelector((state) => state.products);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    dispatch(fetchProducts({ page: currentPage, limit: pageSize, search: searchTerm, category: categoryFilter }));
  }, [dispatch, currentPage, pageSize, searchTerm, categoryFilter]);

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleCategoryFilter = (event) => {
    setCategoryFilter(event.target.value);
  };

  const handleOpenDialog = (product = null) => {
    setEditingProduct(product);
    if (product) {
      reset(product);
    } else {
      reset({});
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingProduct(null);
    reset({});
  };

  const handleSubmitForm = (data) => {
    if (editingProduct) {
      dispatch(updateProduct({ id: editingProduct.id, productData: data }));
    } else {
      dispatch(createProduct(data));
    }
    handleCloseDialog();
  };

  const handleDeleteClick = (product) => {
    setProductToDelete(product);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (productToDelete) {
      dispatch(deleteProduct(productToDelete.id));
    }
    setDeleteDialogOpen(false);
    setProductToDelete(null);
  };

  const columns = [
    { field: 'name', headerName: 'Product Name', width: 200 },
    { field: 'sku', headerName: 'SKU', width: 120 },
    { 
      field: 'category', 
      headerName: 'Category', 
      width: 150,
      valueGetter: (params) => {
        if (!params || !params.row || !params.row.category) return 'Uncategorized';
        return params.row.category.name || 'Uncategorized';
      },
    },
    { 
      field: 'price', 
      headerName: 'Price', 
      width: 100,
      valueFormatter: (params) => {
        if (!params || !params.value) return '$0.00';
        return `$${Number(params.value).toFixed(2)}`;
      },
    },
    { 
      field: 'cost', 
      headerName: 'Cost', 
      width: 100,
      valueFormatter: (params) => {
        if (!params || !params.value) return '$0.00';
        return `$${Number(params.value).toFixed(2)}`;
      },
    },
    { field: 'minQuantity', headerName: 'Min Qty', width: 100 },
    { field: 'maxQuantity', headerName: 'Max Qty', width: 100 },
    {
      field: 'isActive',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => {
        if (!params) {
          return (
            <Chip
              label="Unknown"
              color="default"
              size="small"
            />
          );
        }
        return (
          <Chip
            label={params.value ? 'Active' : 'Inactive'}
            color={params.value ? 'success' : 'default'}
            size="small"
          />
        );
      },
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      sortable: false,
      renderCell: (params) => {
        if (!params || !params.row) {
          return <Box />;
        }
        return (
          <Box>
            <IconButton
              size="small"
              onClick={() => handleOpenDialog(params.row)}
            >
              <EditIcon />
            </IconButton>
            <IconButton
              size="small"
              color="error"
              onClick={() => handleDeleteClick(params.row)}
            >
              <DeleteIcon />
            </IconButton>
          </Box>
        );
      },
    },
  ];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Products</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
        >
          Add Product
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
                label="Search products"
                value={searchTerm}
                onChange={handleSearch}
                InputProps={{
                  startAdornment: <SearchIcon />,
                }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Category Filter</InputLabel>
                <Select
                  value={categoryFilter}
                  onChange={handleCategoryFilter}
                  label="Category Filter"
                  sx={{ minWidth: '150px' }}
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
                fullWidth
                variant="outlined"
                startIcon={<FilterIcon />}
                onClick={() => {
                  setSearchTerm('');
                  setCategoryFilter('');
                }}
              >
                Clear Filters
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Products Data Grid */}
      <Card>
        <CardContent>
          <DataGrid
            rows={products || []}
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
            sx={{
              '& .MuiDataGrid-row': {
                height: '52px !important',
              },
            }}
          />
        </CardContent>
      </Card>

      {/* Add/Edit Product Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingProduct ? 'Edit Product' : 'Add New Product'}
        </DialogTitle>
        <form onSubmit={handleSubmit(handleSubmitForm)}>
          <DialogContent>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  {...register('name')}
                  fullWidth
                  label="Product Name"
                  margin="normal"
                  error={!!errors.name}
                  helperText={errors.name?.message}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  {...register('sku')}
                  fullWidth
                  label="SKU"
                  margin="normal"
                  error={!!errors.sku}
                  helperText={errors.sku?.message}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  {...register('description')}
                  fullWidth
                  label="Description"
                  margin="normal"
                  multiline
                  rows={3}
                  error={!!errors.description}
                  helperText={errors.description?.message}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth margin="normal">
                  <InputLabel>Category</InputLabel>
                  <Select
                    {...register('category')}
                    label="Category"
                    error={!!errors.category}
                    sx={{ minWidth: '200px' }}
                  >
                    <MenuItem value="electronics">Electronics</MenuItem>
                    <MenuItem value="clothing">Clothing</MenuItem>
                    <MenuItem value="books">Books</MenuItem>
                    <MenuItem value="home">Home & Garden</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  {...register('price')}
                  fullWidth
                  label="Price"
                  type="number"
                  margin="normal"
                  error={!!errors.price}
                  helperText={errors.price?.message}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  {...register('cost')}
                  fullWidth
                  label="Cost"
                  type="number"
                  margin="normal"
                  error={!!errors.cost}
                  helperText={errors.cost?.message}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  {...register('minQuantity')}
                  fullWidth
                  label="Minimum Quantity"
                  type="number"
                  margin="normal"
                  error={!!errors.minQuantity}
                  helperText={errors.minQuantity?.message}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  {...register('maxQuantity')}
                  fullWidth
                  label="Maximum Quantity"
                  type="number"
                  margin="normal"
                  error={!!errors.maxQuantity}
                  helperText={errors.maxQuantity?.message}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? <CircularProgress size={20} /> : editingProduct ? 'Update' : 'Create'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete "{productToDelete?.name}"? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Products; 