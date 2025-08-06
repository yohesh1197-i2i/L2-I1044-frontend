import React from 'react';
import { Box, Typography } from '@mui/material';

const LoadingSpinner = ({ message = 'Loading...', size = 'medium' }) => {
  const spinnerSizes = {
    small: 24,
    medium: 40,
    large: 60,
  };

  const spinnerSize = spinnerSizes[size] || spinnerSizes.medium;

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        minHeight: '200px',
      }}
    >
      <Box
        sx={{
          width: spinnerSize,
          height: spinnerSize,
          position: 'relative',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            border: `3px solid transparent`,
            borderTop: `3px solid #6366f1`,
            borderRight: `3px solid #8b5cf6`,
            animation: 'spin 1s linear infinite',
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: `${spinnerSize * 0.6}px`,
            height: `${spinnerSize * 0.6}px`,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%)',
          },
        }}
      />
      {message && (
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            fontWeight: 500,
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          {message}
        </Typography>
      )}
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </Box>
  );
};

export default LoadingSpinner; 