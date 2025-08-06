import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { createTheme } from '@mui/material/styles';
import store from '../store';
import App from '../App';

const theme = createTheme();

const renderWithProviders = (component) => {
  return render(
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <BrowserRouter>
          {component}
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  );
};

describe('App', () => {
  it('renders without crashing', () => {
    renderWithProviders(<App />);
    expect(screen.getByText(/Enterprise Hub/i)).toBeInTheDocument();
  });

  it('redirects to login when not authenticated', () => {
    renderWithProviders(<App />);
    // Should redirect to login page
    expect(window.location.pathname).toBe('/login');
  });
}); 