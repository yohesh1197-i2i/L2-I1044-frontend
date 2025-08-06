import React, { useState } from 'react';
import { Box, Button, Typography, Paper, Alert } from '@mui/material';
import { useDispatch } from 'react-redux';
import { fetchProducts } from '../store/slices/productSlice';

const ApiTest = () => {
  const [testResult, setTestResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const testAuthenticatedRequest = async () => {
    setLoading(true);
    setTestResult(null);
    
    try {
      console.log('Testing authenticated request...');
      const token = localStorage.getItem('token');
      console.log('Token before request:', token);
      
      // Test with Redux action
      const result = await dispatch(fetchProducts({ page: 1, limit: 5 })).unwrap();
      console.log('API test result:', result);
      
      setTestResult({
        success: true,
        message: 'Authenticated request successful!',
        data: result
      });
    } catch (error) {
      console.error('API test error:', error);
      setTestResult({
        success: false,
        message: 'Authenticated request failed!',
        error: error.message || 'Unknown error'
      });
    } finally {
      setLoading(false);
    }
  };

  const testDirectApiCall = async () => {
    setLoading(true);
    setTestResult(null);
    
    try {
      console.log('Testing direct API call...');
      const token = localStorage.getItem('token');
      console.log('Token before direct call:', token);
      
      const response = await fetch('http://localhost:3001/api/products?page=1&limit=5', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      const data = await response.json();
      console.log('Direct API response:', data);
      
      if (response.ok) {
        setTestResult({
          success: true,
          message: 'Direct API call successful!',
          data: data
        });
      } else {
        setTestResult({
          success: false,
          message: 'Direct API call failed!',
          error: data.message || 'Unknown error'
        });
      }
    } catch (error) {
      console.error('Direct API test error:', error);
      setTestResult({
        success: false,
        message: 'Direct API call failed!',
        error: error.message || 'Unknown error'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper sx={{ p: 2, m: 2 }}>
      <Typography variant="h6" gutterBottom>
        API Test Component
      </Typography>
      
      <Box sx={{ mb: 2 }}>
        <Typography variant="body2" color="text.secondary">
          Test authenticated API requests to verify token is being sent correctly.
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
        <Button 
          variant="contained" 
          onClick={testAuthenticatedRequest}
          disabled={loading}
        >
          Test Redux API Call
        </Button>
        <Button 
          variant="outlined" 
          onClick={testDirectApiCall}
          disabled={loading}
        >
          Test Direct API Call
        </Button>
      </Box>

      {loading && (
        <Alert severity="info">
          Testing API request...
        </Alert>
      )}

      {testResult && (
        <Alert severity={testResult.success ? 'success' : 'error'}>
          <Typography variant="body2">
            <strong>{testResult.message}</strong>
          </Typography>
          {testResult.error && (
            <Typography variant="body2" sx={{ mt: 1 }}>
              Error: {testResult.error}
            </Typography>
          )}
          {testResult.data && (
            <Typography variant="body2" sx={{ mt: 1 }}>
              Data received: {JSON.stringify(testResult.data).substring(0, 100)}...
            </Typography>
          )}
        </Alert>
      )}
    </Paper>
  );
};

export default ApiTest; 