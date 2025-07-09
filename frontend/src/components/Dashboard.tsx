import React from 'react';
import { Grid, Paper, Typography } from '@mui/material';

const Dashboard = () => (
  <Grid container spacing={3} sx={{ mt: 2 }}>
    <Grid item xs={12} md={6}>
      <Paper sx={{ p: 3, textAlign: 'center', background: '#e3f2fd' }}>
        <Typography variant="h5" color="primary">סך ההכנסות</Typography>
        <Typography variant="h3">₪ 0</Typography>
      </Paper>
    </Grid>
    <Grid item xs={12} md={6}>
      <Paper sx={{ p: 3, textAlign: 'center', background: '#ffebee' }}>
        <Typography variant="h5" color="secondary">סך ההוצאות</Typography>
        <Typography variant="h3">₪ 0</Typography>
      </Paper>
    </Grid>
  </Grid>
);

export default Dashboard;
