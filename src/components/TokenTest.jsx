import React, { useState, useEffect } from 'react';
import { Box, Button, Typography, Paper } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { login } from '../store/slices/authSlice';

const TokenTest = () => {
  const [localToken, setLocalToken] = useState(null);
  const { token, isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem('token');
    setLocalToken(token);
  }, []);

  const checkToken = () => {
    const token = localStorage.getItem('token');
    setLocalToken(token);
    console.log('Current localStorage token:', token);
    console.log('Redux state token:', token);
    console.log('Redux isAuthenticated:', isAuthenticated);
    console.log('Redux user:', user);
  };

  const clearToken = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    setLocalToken(null);
    console.log('Tokens cleared');
  };

  const testLogin = async () => {
    try {
      console.log('Testing login...');
      const result = await dispatch(login({
        email: 'test@example.com',
        password: 'TestPass123'
      })).unwrap();
      console.log('Login result:', result);
      
      // Update local token state
      const token = localStorage.getItem('token');
      setLocalToken(token);
    } catch (error) {
      console.error('Login test failed:', error);
    }
  };

  return (
    <Paper sx={{ p: 2, m: 2 }}>
      <Typography variant="h6" gutterBottom>
        Token Test Component
      </Typography>
      
      <Box sx={{ mb: 2 }}>
        <Typography variant="body2">
          <strong>localStorage token:</strong> {localToken ? 'EXISTS' : 'NOT FOUND'}
        </Typography>
        <Typography variant="body2">
          <strong>Redux token:</strong> {token ? 'EXISTS' : 'NOT FOUND'}
        </Typography>
        <Typography variant="body2">
          <strong>Redux isAuthenticated:</strong> {isAuthenticated ? 'TRUE' : 'FALSE'}
        </Typography>
        <Typography variant="body2">
          <strong>Redux user:</strong> {user ? `${user.firstName} ${user.lastName}` : 'NOT FOUND'}
        </Typography>
        {localToken && (
          <Typography variant="body2" sx={{ wordBreak: 'break-all', fontSize: '0.7rem', mt: 1 }}>
            <strong>Token value:</strong> {localToken.substring(0, 50)}...
          </Typography>
        )}
      </Box>

      <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
        <Button variant="contained" onClick={checkToken}>
          Check Token
        </Button>
        <Button variant="outlined" onClick={clearToken}>
          Clear Token
        </Button>
        <Button variant="contained" color="secondary" onClick={testLogin}>
          Test Login
        </Button>
      </Box>
    </Paper>
  );
};

export default TokenTest; 