import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  direction: 'rtl',
  palette: {
    primary: { main: '#1976d2', contrastText: '#fff' },
    secondary: { main: '#f50057', contrastText: '#fff' },
    background: { default: '#f4f6fa', paper: '#fff' },
    success: { main: '#43a047' },
    error: { main: '#d32f2f' },
    info: { main: '#0288d1' },
    warning: { main: '#ffa000' },
    text: { primary: '#222', secondary: '#555' },
  },
  typography: {
    fontFamily: 'Heebo, Assistant, Arial, sans-serif',
    h1: { fontWeight: 900 },
    h2: { fontWeight: 800 },
    h3: { fontWeight: 700 },
    h4: { fontWeight: 700 },
    h5: { fontWeight: 600 },
    h6: { fontWeight: 600 },
    button: { fontWeight: 700, letterSpacing: 1 },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          textTransform: 'none',
          fontWeight: 700,
          boxShadow: 'none',
        },
        containedPrimary: {
          background: 'linear-gradient(90deg, #1976d2 60%, #2196f3 100%)',
        },
        containedSecondary: {
          background: 'linear-gradient(90deg, #f50057 60%, #ff4081 100%)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          boxShadow: '0 2px 12px 0 rgba(25, 118, 210, 0.08)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          background: '#fff',
          borderRadius: 8,
        },
      },
    },
  },
});
export default theme;
