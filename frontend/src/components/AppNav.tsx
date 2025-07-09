import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';

const AppNav = () => (
  <AppBar position="static" color="primary">
    <Toolbar>
      <Typography variant="h6" sx={{ flexGrow: 1 }}>
        הנהלת חשבונות
      </Typography>
      <Box>
        <Button color="inherit">הכנסות</Button>
        <Button color="inherit">הוצאות</Button>
        <Button color="inherit">לקוחות</Button>
        <Button color="inherit">דוחות</Button>
      </Box>
    </Toolbar>
  </AppBar>
);

export default AppNav;
