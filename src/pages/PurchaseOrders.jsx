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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper as MuiPaper,
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  Visibility as ViewIcon,
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';
import { useSelector, useDispatch } from 'react-redux';
import { useForm, useFieldArray } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  fetchPurchaseOrders,
  createPurchaseOrder,
  updatePurchaseOrder,
  deletePurchaseOrder,
  approvePurchaseOrder,
  setCurrentPage,
  setPageSize,
} from '../store/slices/purchaseOrderSlice';
import { fetchProducts } from '../store/slices/productSlice';
import { fetchWarehouses } from '../store/slices/warehouseSlice';
import { fetchSuppliers } from '../store/slices/supplierSlice';

const schema = yup.object().shape({
  poNumber: yup.string().required('PO Number is required'),
  supplierId: yup.number().required('Supplier is required'),
  warehouseId: yup.number().required('Warehouse is required'),
  expectedDeliveryDate: yup.date().required('Expected delivery date is required'),
  notes: yup.string(),
  items: yup.array().of(
    yup.object().shape({
      productId: yup.number().required('Product is required'),
      quantity: yup.number().positive('Quantity must be positive').required('Quantity is required'),
      unitPrice: yup.number().positive('Unit price must be positive').required('Unit price is required'),
    })
  ).min(1, 'At least one item is required'),
});

const PurchaseOrders = () => {
  const dispatch = useDispatch();
  const { purchaseOrders, loading, error, totalCount, currentPage, pageSize } = useSelector((state) => state.purchaseOrders);
  const { products } = useSelector((state) => state.products);
  const { warehouses } = useSelector((state) => state.warehouses);
  const { suppliers } = useSelector((state) => state.suppliers);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [openViewDialog, setOpenViewDialog] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [viewingOrder, setViewingOrder] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState(false);
  const [orderToDelete, setOrderToDelete] = useState(null);

  const {
    register,
    handleSubmit,
    control,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      items: [{ productId: '', quantity: 1, unitPrice: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items',
  });

  const watchedItems = watch('items');

  // Debug log to monitor watchedItems
  useEffect(() => {
    console.log('Watched items:', watchedItems);
  }, [watchedItems]);

  useEffect(() => {
    dispatch(fetchPurchaseOrders({ page: currentPage, limit: pageSize, search: searchTerm, status: statusFilter }));
  }, [dispatch, currentPage, pageSize, searchTerm, statusFilter]);

  // Fetch products and warehouses once on component mount
  useEffect(() => {
    dispatch(fetchProducts({ page: 1, limit: 100 }));
    dispatch(fetchWarehouses({ page: 1, limit: 100 }));
    dispatch(fetchSuppliers({ page: 1, limit: 100 }));
  }, [dispatch]);

  // Initialize form values when dialog opens
  useEffect(() => {
    if (openDialog && fields.length > 0) {
      // Ensure all items have proper default values
      fields.forEach((field, index) => {
        const currentQuantity = watch(`items.${index}.quantity`);
        const currentUnitPrice = watch(`items.${index}.unitPrice`);
        
        if (currentQuantity === undefined || currentQuantity === '') {
          setValue(`items.${index}.quantity`, 1);
        }
        if (currentUnitPrice === undefined || currentUnitPrice === '') {
          setValue(`items.${index}.unitPrice`, 0);
        }
      });
    }
  }, [openDialog, fields, watch, setValue]);

  // Initialize form with default values when component mounts
  useEffect(() => {
    if (fields.length === 0) {
      // Set initial default values
      setValue('items', [{ productId: '', quantity: 1, unitPrice: 0 }]);
    }
  }, [fields.length, setValue]);

  const handleSearch = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleStatusFilter = (event) => {
    setStatusFilter(event.target.value);
  };

  const handleOpenDialog = (order = null) => {
    if (order) {
      setEditingOrder(order);
      reset({
        poNumber: order.poNumber,
        supplierId: order.supplier?.id,
        warehouseId: order.warehouse?.id,
        expectedDeliveryDate: order.expectedDeliveryDate ? new Date(order.expectedDeliveryDate).toISOString().split('T')[0] : '',
        notes: order.notes,
        items: order.items?.map(item => ({
          productId: item.product?.id,
          quantity: Number(item.quantity) || 1,
          unitPrice: Number(item.unitPrice) || 0,
        })) || [{ productId: '', quantity: 1, unitPrice: 0 }],
      });
    } else {
      setEditingOrder(null);
      reset({
        poNumber: '',
        supplierId: '',
        warehouseId: '',
        expectedDeliveryDate: '',
        notes: '',
        items: [{ productId: '', quantity: 1, unitPrice: 0 }],
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingOrder(null);
    reset();
  };

  const handleOpenViewDialog = (order) => {
    setViewingOrder(order);
    setOpenViewDialog(true);
  };

  const handleCloseViewDialog = () => {
    setOpenViewDialog(false);
    setViewingOrder(null);
  };

  const handleSubmitForm = (data) => {
    if (editingOrder) {
      dispatch(updatePurchaseOrder({ id: editingOrder.id, ...data }));
    } else {
      dispatch(createPurchaseOrder(data));
    }
    handleCloseDialog();
  };

  const handleDeleteClick = (order) => {
    setOrderToDelete(order);
    setDeleteDialog(true);
  };

  const handleDeleteConfirm = () => {
    if (orderToDelete) {
      dispatch(deletePurchaseOrder(orderToDelete.id));
    }
    setDeleteDialog(false);
    setOrderToDelete(null);
  };

  const handleApproveOrder = (order) => {
    dispatch(approvePurchaseOrder(order.id));
  };

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved':
        return 'success';
      case 'pending':
        return 'warning';
      case 'rejected':
        return 'error';
      case 'delivered':
        return 'info';
      default:
        return 'default';
    }
  };

  const calculateTotal = (items) => {
    if (!items || !Array.isArray(items)) return 0;
    return items.reduce((sum, item) => {
      const quantity = Number(item?.quantity) || 0;
      const unitPrice = Number(item?.unitPrice) || 0;
      return sum + (quantity * unitPrice);
    }, 0);
  };

  const calculateItemTotal = (index) => {
    try {
      const item = watchedItems?.[index];
      console.log(`Item ${index}:`, item); // Debug log
      if (!item) return '0.00';
      
      const quantity = parseFloat(item.quantity) || 0;
      const unitPrice = parseFloat(item.unitPrice) || 0;
      
      console.log(`Item ${index} values:`, { quantity, unitPrice, total: quantity * unitPrice }); // Debug log
      return (quantity * unitPrice).toFixed(2);
    } catch (error) {
      console.error('Error calculating item total:', error);
      return '0.00';
    }
  };

  const columns = [
    {
      field: 'poNumber',
      headerName: 'PO Number',
      width: 150,
      renderCell: (params) => {
        if (!params || !params.value) return 'N/A';
        return `PO-${params.value}`;
      },
    },
    {
      field: 'supplierName',
      headerName: 'Supplier',
      width: 200,
      renderCell: (params) => {
        if (!params || !params.row || !params.row.supplier) return 'Unknown Supplier';
        return params.row.supplier.name || 'Unknown Supplier';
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
      field: 'totalAmount',
      headerName: 'Total Amount',
      width: 130,
      renderCell: (params) => {
        if (!params || !params.value) return '$0.00';
        return `$${Number(params.value).toFixed(2)}`;
      },
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => {
        if (!params || !params.value) return 'Unknown';
        return (
          <Chip
            label={params.value}
            color={getStatusColor(params.value)}
            size="small"
          />
        );
      },
    },
    {
      field: 'expectedDeliveryDate',
      headerName: 'Expected Delivery',
      width: 150,
      renderCell: (params) => {
        if (!params || !params.value) return 'N/A';
        return new Date(params.value).toLocaleDateString();
      },
    },
    {
      field: 'createdAt',
      headerName: 'Created',
      width: 120,
      renderCell: (params) => {
        if (!params || !params.value) return 'N/A';
        return new Date(params.value).toLocaleDateString();
      },
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 200,
      sortable: false,
      renderCell: (params) => {
        const order = params.row;
        return (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton
              size="small"
              onClick={() => handleOpenViewDialog(order)}
              color="info"
            >
              <ViewIcon />
            </IconButton>
            {order.status === 'PENDING' && (
              <>
                <IconButton
                  size="small"
                  onClick={() => handleOpenDialog(order)}
                  color="primary"
                >
                  <EditIcon />
                </IconButton>
                <IconButton
                  size="small"
                  onClick={() => handleApproveOrder(order)}
                  color="success"
                >
                  <ApproveIcon />
                </IconButton>
                <IconButton
                  size="small"
                  onClick={() => handleDeleteClick(order)}
                  color="error"
                >
                  <DeleteIcon />
                </IconButton>
              </>
            )}
          </Box>
        );
      },
    },
  ];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">Purchase Orders</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => handleOpenDialog()}
        >
          New Purchase Order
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
                label="Search Purchase Orders"
                value={searchTerm}
                onChange={handleSearch}
                InputProps={{
                  startAdornment: <SearchIcon sx={{ mr: 1, color: 'text.secondary' }} />,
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
                  <MenuItem value="PENDING">Pending</MenuItem>
                  <MenuItem value="APPROVED">Approved</MenuItem>
                  <MenuItem value="REJECTED">Rejected</MenuItem>
                  <MenuItem value="DELIVERED">Delivered</MenuItem>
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

      {/* Purchase Orders Data Grid */}
      <Card>
        <CardContent>
          <DataGrid
            rows={purchaseOrders || []}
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

      {/* Add/Edit Purchase Order Dialog */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="lg" fullWidth>
        <DialogTitle>
          {editingOrder ? 'Edit Purchase Order' : 'New Purchase Order'}
        </DialogTitle>
        <form onSubmit={handleSubmit(handleSubmitForm)}>
          <DialogContent>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  {...register('poNumber')}
                  fullWidth
                  label="PO Number"
                  margin="normal"
                  error={!!errors.poNumber}
                  helperText={errors.poNumber?.message}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth margin="normal">
                  <InputLabel>Warehouse</InputLabel>
                  <Select
                    {...register('warehouseId')}
                    label="Warehouse"
                    error={!!errors.warehouseId}
                    sx={{ minWidth: '200px' }}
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
                <FormControl fullWidth margin="normal">
                  <InputLabel>Supplier</InputLabel>
                  <Select
                    {...register('supplierId')}
                    label="Supplier"
                    error={!!errors.supplierId}
                    sx={{ minWidth: '200px' }}
                  >
                    {(suppliers || []).map((supplier) => (
                      <MenuItem key={supplier.id} value={supplier.id}>
                        {supplier.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  {...register('expectedDeliveryDate')}
                  fullWidth
                  label="Expected Delivery Date"
                  type="date"
                  margin="normal"
                  InputLabelProps={{ shrink: true }}
                  error={!!errors.expectedDeliveryDate}
                  helperText={errors.expectedDeliveryDate?.message}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  {...register('notes')}
                  fullWidth
                  label="Notes"
                  margin="normal"
                  multiline
                  rows={3}
                  error={!!errors.notes}
                  helperText={errors.notes?.message}
                />
              </Grid>

              {/* Order Items */}
              <Grid item xs={12}>
                <Typography variant="h6" gutterBottom>
                  Order Items
                </Typography>
                {fields.map((field, index) => (
                  <Box key={field.id} sx={{ mb: 2, p: 2, border: '1px solid #e0e0e0', borderRadius: 1 }}>
                    <Grid container spacing={2} alignItems="center">
                      <Grid item xs={12} md={4}>
                        <FormControl fullWidth>
                          <InputLabel>Product</InputLabel>
                          <Select
                            {...register(`items.${index}.productId`)}
                            label="Product"
                            error={!!errors.items?.[index]?.productId}
                            sx={{ minWidth: '180px' }}
                          >
                            {(products || []).map((product) => (
                              <MenuItem key={product.id} value={product.id}>
                                {product.name}
                              </MenuItem>
                            ))}
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <TextField
                          value={watchedItems?.[index]?.quantity || ''}
                          onChange={(e) => {
                            const value = parseFloat(e.target.value) || 0;
                            setValue(`items.${index}.quantity`, value);
                          }}
                          fullWidth
                          label="Quantity"
                          type="number"
                          error={!!errors.items?.[index]?.quantity}
                          helperText={errors.items?.[index]?.quantity?.message}
                        />
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <TextField
                          value={watchedItems?.[index]?.unitPrice || ''}
                          onChange={(e) => {
                            const value = parseFloat(e.target.value) || 0;
                            setValue(`items.${index}.unitPrice`, value);
                          }}
                          fullWidth
                          label="Unit Price"
                          type="number"
                          error={!!errors.items?.[index]?.unitPrice}
                          helperText={errors.items?.[index]?.unitPrice?.message}
                        />
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <TextField
                          fullWidth
                          label="Total"
                          value={calculateItemTotal(index)}
                          InputProps={{ readOnly: true }}
                        />
                      </Grid>
                      <Grid item xs={12} md={2}>
                        <Button
                          variant="outlined"
                          color="error"
                          onClick={() => remove(index)}
                          disabled={fields.length === 1}
                        >
                          Remove
                        </Button>
                      </Grid>
                    </Grid>
                  </Box>
                ))}
                <Button
                  variant="outlined"
                  onClick={() => {
                    append({ productId: '', quantity: 1, unitPrice: 0 });
                  }}
                >
                  Add Item
                </Button>
                {errors.items && (
                  <Alert severity="error" sx={{ mt: 1 }}>
                    {errors.items.message}
                  </Alert>
                )}
              </Grid>

              {/* Order Total */}
              <Grid item xs={12}>
                <Typography variant="h6" align="right">
                  Total: ${calculateTotal(watchedItems).toFixed(2)}
                </Typography>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleCloseDialog}>Cancel</Button>
            <Button type="submit" variant="contained" disabled={loading}>
              {loading ? <CircularProgress size={20} /> : (editingOrder ? 'Update Order' : 'Create Order')}
            </Button>
          </DialogActions>
        </form>
      </Dialog>

      {/* View Purchase Order Dialog */}
      <Dialog open={openViewDialog} onClose={handleCloseViewDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          Purchase Order Details - {viewingOrder?.poNumber ? `PO-${viewingOrder.poNumber}` : 'N/A'}
        </DialogTitle>
        <DialogContent>
          {viewingOrder && (
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" color="text.secondary">PO Number</Typography>
                <Typography variant="body1">PO-{viewingOrder.poNumber}</Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" color="text.secondary">Status</Typography>
                <Chip
                  label={viewingOrder.status}
                  color={getStatusColor(viewingOrder.status)}
                  size="small"
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" color="text.secondary">Supplier</Typography>
                <Typography variant="body1">{viewingOrder.supplier?.name || 'N/A'}</Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" color="text.secondary">Warehouse</Typography>
                <Typography variant="body1">{viewingOrder.warehouse?.name || 'N/A'}</Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" color="text.secondary">Expected Delivery</Typography>
                <Typography variant="body1">
                  {viewingOrder.expectedDeliveryDate ? new Date(viewingOrder.expectedDeliveryDate).toLocaleDateString() : 'N/A'}
                </Typography>
              </Grid>
              <Grid item xs={12} md={6}>
                <Typography variant="subtitle2" color="text.secondary">Total Amount</Typography>
                <Typography variant="body1">${Number(viewingOrder.totalAmount).toFixed(2)}</Typography>
              </Grid>
              {viewingOrder.notes && (
                <Grid item xs={12}>
                  <Typography variant="subtitle2" color="text.secondary">Notes</Typography>
                  <Typography variant="body1">{viewingOrder.notes}</Typography>
                </Grid>
              )}
              <Grid item xs={12}>
                <Typography variant="subtitle2" color="text.secondary" gutterBottom>Order Items</Typography>
                <TableContainer component={MuiPaper}>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Product</TableCell>
                        <TableCell align="right">Quantity</TableCell>
                        <TableCell align="right">Unit Price</TableCell>
                        <TableCell align="right">Total</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {viewingOrder.items?.map((item, index) => (
                        <TableRow key={index}>
                          <TableCell>{item.product?.name || 'N/A'}</TableCell>
                          <TableCell align="right">{item.quantity}</TableCell>
                          <TableCell align="right">${Number(item.unitPrice).toFixed(2)}</TableCell>
                          <TableCell align="right">${(item.quantity * item.unitPrice).toFixed(2)}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseViewDialog}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialog} onClose={() => setDeleteDialog(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete purchase order {orderToDelete?.poNumber ? `PO-${orderToDelete.poNumber}` : ''}?
            This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog(false)}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PurchaseOrders; 