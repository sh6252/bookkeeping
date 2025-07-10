import React from 'react';
import { Paper, Box, Button, Typography } from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import ReceiptIcon from '@mui/icons-material/Receipt';
import MoneyOffIcon from '@mui/icons-material/MoneyOff';
import PeopleIcon from '@mui/icons-material/People';
import AssessmentIcon from '@mui/icons-material/Assessment';
import { useNavigate } from 'react-router-dom';

const quickLinks = [
  { label: 'הכנסה חדשה', icon: <AddCircleIcon color="success" />, to: '/income' },
  { label: 'הוצאה חדשה', icon: <MoneyOffIcon color="error" />, to: '/expenses' },
  { label: 'לקוחות', icon: <PeopleIcon color="primary" />, to: '/customers' },
  { label: 'דוחות', icon: <AssessmentIcon color="secondary" />, to: '/reports' },
];

const QuickLinks: React.FC = () => {
  const navigate = useNavigate();
  return (
    <Paper sx={{ p: 2, display: 'flex', gap: 2, justifyContent: 'center', background: '#e3f2fd', boxShadow: 1, mb: 2 }}>
      {quickLinks.map(link => (
        <Button
          key={link.label}
          startIcon={link.icon}
          variant="contained"
          color="inherit"
          sx={{ minWidth: 120, fontWeight: 700, bgcolor: '#fff', color: '#1976d2', boxShadow: 2, borderRadius: 3 }}
          onClick={() => navigate(link.to)}
        >
          <Typography variant="body1">{link.label}</Typography>
        </Button>
      ))}
    </Paper>
  );
};

export default QuickLinks;
