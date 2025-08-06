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
  fetchWarehouses,
  createWarehouse,
  updateWarehouse,
  deleteWarehouse,
  setCurrentPage,
  setPageSize,
} from '../store/slices/warehouseSlice';

const schema = yup.object().shape({
  name: yup.string().required('Warehouse name is required'),
  location: yup.string().required('Location is required'),
  capacity: yup.number().positive('Capacity must be positive').required('Capacity is required'),
  manager: yup.string().required('Manager is required'),
  contactEmail: yup.string().email('Please enter a valid email').required('Contact email is required'),
  contactPhone: yup.string().required('Contact phone is required'),
  status: yup.string().required('Status is required'),
});

const Warehouses = () => {
  const dispatch = useDispatch();
  const { warehouses, loading, error, totalCount, currentPage, pageSize } = useSelector((state) => state.warehouses);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingWarehouse, setEditingWarehouse] = useState(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [warehouseToDelete, setWarehouseToDelete] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    dispatch(fetchWarehouses({ page: currentPage, limit: pageSize, search: searchTerm, status: statusFilter }));
  }, [dispatch, currentPage, pageSize, searchTerm, statusFilter]);

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleStatusFilter = (event) => {
    setStatusFilter(event.target.value);
  };

  const handleOpenDialog = (warehouse = null) => {
    setEditingWarehouse(warehouse);
    if (warehouse) {
      reset(warehouse);
    } else {
      reset({});
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingWarehouse(null);
    reset({});
  };

  const handleSubmitForm = (data) => {
    if (editingWarehouse) {
      dispatch(updateWarehouse({ id: editingWarehouse.id, warehouseData: data }));
    } else {
      dispatch(createWarehouse(data));
    }
    handleCloseDialog();
  };

  const handleDeleteClick = (warehouse) => {
    setWarehouseToDelete(warehouse);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (warehouseToDelete) {
      dispatch(deleteWarehouse(warehouseToDelete.id));
    }
    setDeleteDialogOpen(false);
    setWarehouseToDelete(null);
  };

  const columns = [
    { field: 'name', headerName: 'Warehouse Name', width: 200 },
    { 
      field: 'location', 
      headerName: 'Location', 
      width: 200,
      renderCell: (params) => {
        if (!params || !params.row) return 'N/A';
        const { city, state, country } = params.row;
        return `${city}, ${state}, ${country}`;
      },
    },
    { 
      field: 'capacity', 
      headerName: 'Capacity', 
      width: 120,
      renderCell: (params) => {
        if (!params || !params.value) return 'N/A';
        return params.value.toLocaleString();
      },
    },
    { 
      field: 'email', 
      headerName: 'Contact Email', 
      width: 200,
      renderCell: (params) => {
        if (!params || !params.value) return 'N/A';
        return params.value;
      },
    },
    { 
      field: 'phone', 
      headerName: 'Contact Phone', 
      width: 150,
      renderCell: (params) => {
        if (!params || !params.value) return 'N/A';
        return params.value;
      },
    },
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
        <Typography variant="h4">Warehouses</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
        >
          Add Warehouse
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
                label="Search warehouses"
                value={searchTerm}
                onChange={handleSearch}
                InputProps={{
                  startAdornment: <SearchIcon />,
                }}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Status Filter</InputLabel>
                <Select
                  value={statusFilter}
                  onChange={handleStatusFilter}
                  label="Status Filter"
                  sx={{ minWidth: '150px' }}
                >
                  <MenuItem value="">All Statuses</MenuItem>
                  <MenuItem value="true">Active</MenuItem>
                  <MenuItem value="false">Inactive</MenuItem>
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
                  setStatusFilter('');
                }}
              >
                Clear Filters
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Warehouses Data Grid */}
      <Card>
        <CardContent>
          <DataGrid
            rows={warehouses || []}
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

      {/* Add/Edit Warehouse Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingWarehouse ? 'Edit Warehouse' : 'Add New Warehouse'}
        </DialogTitle>
        <form onSubmit={handleSubmit(handleSubmitForm)}>
          <DialogContent>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  {...register('name')}
                  fullWidth
                  label="Warehouse Name"
                  margin="normal"
                  error={!!errors.name}
                  helperText={errors.name?.message}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  {...register('address')}
                  fullWidth
                  label="Address"
                  margin="normal"
                  error={!!errors.address}
                  helperText={errors.address?.message}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  {...register('city')}
                  fullWidth
                  label="City"
                  margin="normal"
                  error={!!errors.city}
                  helperText={errors.city?.message}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  {...register('state')}
                  fullWidth
                  label="State"
                  margin="normal"
                  error={!!errors.state}
                  helperText={errors.state?.message}
                />
              </Grid>
              <Grid item xs={12} md={4}>
                <TextField
                  {...register('country')}
                  fullWidth
                  label="Country"
                  margin="normal"
                  error={!!errors.country}
                  helperText={errors.country?.message}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  {...register('postalCode')}
                  fullWidth
                  label="Postal Code"
                  margin="normal"
                  error={!!errors.postalCode}
                  helperText={errors.postalCode?.message}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  {...register('capacity')}
                  fullWidth
                  label="Capacity"
                  type="number"
                  margin="normal"
                  error={!!errors.capacity}
                  helperText={errors.capacity?.message}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  {...register('phone')}
                  fullWidth
                  label="Contact Phone"
                  margin="normal"
                  error={!!errors.phone}
                  helperText={errors.phone?.message}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  {...register('email')}
                  fullWidth
                  label="Contact Email"
                  type="email"
                  margin="normal"
                  error={!!errors.email}
                  helperText={errors.email?.message}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth margin="normal">
                  <InputLabel>Status</InputLabel>
                  <Select
                    {...register('isActive')}
                    label="Status"
                    error={!!errors.isActive}
                    sx={{ minWidth: '200px' }}
                  >
                    <MenuItem value={true}>Active</MenuItem>
                    <MenuItem value={false}>Inactive</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? <CircularProgress size={20} /> : editingWarehouse ? 'Update' : 'Create'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete "{warehouseToDelete?.name}"? This action cannot be undone.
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

export default Warehouses; 