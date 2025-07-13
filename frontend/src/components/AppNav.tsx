import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Tooltip, useTheme } from '@mui/material';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';

const navItems = [
  { label: 'הכנסות', path: '/income', aria: 'מעבר לעמוד הכנסות' },
  { label: 'הוצאות', path: '/expenses', aria: 'מעבר לעמוד הוצאות' },
  { label: 'לקוחות', path: '/customers', aria: 'מעבר לעמוד לקוחות' },
  { label: 'דוחות', path: '/reports', aria: 'מעבר לעמוד דוחות' },
];

// ניתן להחליף ל-hook של router כדי להדגיש עמוד נבחר
const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';

const AppNav = () => {
  const theme = useTheme();
  return (
    <AppBar position="static" color="primary" sx={{ direction: 'rtl', boxShadow: 3 }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', minHeight: 64 }}>
        <Box display="flex" alignItems="center" gap={1}>
          <AccountBalanceIcon sx={{ fontSize: 32, color: 'secondary.light', ml: 1 }} aria-label="אייקון הנהלת חשבונות" />
          <Typography
            variant="h6"
            sx={{ fontWeight: 700, letterSpacing: 1, color: 'common.white', userSelect: 'none' }}
            aria-label="כותרת ראשית"
          >
            הנהלת חשבונות
          </Typography>
        </Box>
        <Box display="flex" gap={1}>
          {navItems.map(item => (
            <Tooltip title={item.label} arrow key={item.label}>
              <Button
                color="inherit"
                aria-label={item.aria}
                href={item.path}
                sx={{
                  fontWeight: 600,
                  fontSize: 17,
                  borderRadius: 2,
                  px: 2.5,
                  py: 1,
                  bgcolor: currentPath === item.path ? theme.palette.secondary.light : 'transparent',
                  color: currentPath === item.path ? theme.palette.primary.dark : 'inherit',
                  boxShadow: currentPath === item.path ? 2 : 0,
                  transition: 'background 0.2s, color 0.2s',
                  '&:hover': {
                    bgcolor: theme.palette.secondary.main,
                    color: theme.palette.primary.contrastText,
                  },
                }}
                tabIndex={0}
              >
                {item.label}
              </Button>
            </Tooltip>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default AppNav;
