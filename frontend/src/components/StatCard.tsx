import React from 'react';
import { Paper, Typography } from '@mui/material';

interface StatCardProps {
  title: string;
  value: number | string;
  color?: string;
  icon?: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, color = '#1976d2', icon }) => (
  <Paper sx={{ p: 3, textAlign: 'center', background: '#fff', borderTop: `6px solid ${color}`, minHeight: 120, boxShadow: 3 }}>
    {icon && <div style={{ fontSize: 36, marginBottom: 8 }}>{icon}</div>}
    <Typography variant="h6" sx={{ color, fontWeight: 700 }}>{title}</Typography>
    <Typography variant="h4" sx={{ fontWeight: 900, color: '#222', mt: 1 }}>{value}</Typography>
  </Paper>
);

export default StatCard;
