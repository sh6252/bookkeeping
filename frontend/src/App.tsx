import React from 'react';
import { ThemeProvider, CssBaseline, Container } from '@mui/material';
import theme from './theme';
import AppNav from './components/AppNav';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './AppRoutes';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AppNav />
        <Container maxWidth="md" sx={{ mt: 4 }}>
          <AppRoutes />
        </Container>
      </BrowserRouter>
    </ThemeProvider>
  );
}
export default App;
