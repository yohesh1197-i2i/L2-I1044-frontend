import React, { useState } from 'react';
import { Box, useTheme, useMediaQuery, Container } from '@mui/material';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const Layout = ({ children }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);

  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSidebarClose = () => {
    if (isMobile) {
      setSidebarOpen(false);
    }
  };

  return (
    <Box 
      sx={{ 
        display: 'flex', 
        minHeight: '100vh',
        backgroundColor: 'background.default',
      }}
    >
      <Sidebar
        open={sidebarOpen}
        onClose={handleSidebarClose}
        width={240}
      />
      
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          width: { md: `calc(100% - ${240}px)` },
          minHeight: '100vh',
        }}
      >
        <Navbar onSidebarToggle={handleSidebarToggle} />
        
        <Container
          maxWidth={false}
          sx={{
            flexGrow: 1,
            py: 0,
            px: { xs: 1, sm: 2, md: 3 },
            mt: 8, // Account for fixed navbar
            backgroundColor: 'background.default',
            minHeight: 'calc(100vh - 64px)', // Minimum height minus navbar
            display: 'flex',
            flexDirection: 'column',
            overflow: 'auto',
          }}
        >
          <Box
            sx={{
              flexGrow: 1,
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
              maxWidth: '100%',
              mx: 'auto',
              minHeight: '100%',
            }}
          >
            {children}
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default Layout; 