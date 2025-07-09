import React from 'react';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';

interface ReportSummaryProps {
  summary: {
    totalIncome: number;
    totalExpense: number;
    profit?: number;
  };
}

const ReportSummary: React.FC<ReportSummaryProps> = ({ summary }) => (
  <Paper sx={{ p: 3, mb: 2, background: '#f5f5f5' }}>
    <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} justifyContent="space-between" alignItems="stretch">
      <Box flex={1} textAlign="center">
        <Typography variant="h6" color="primary">סה"כ הכנסות</Typography>
        <Typography variant="h4">₪ {summary.totalIncome?.toLocaleString() ?? 0}</Typography>
      </Box>
      <Box flex={1} textAlign="center">
        <Typography variant="h6" color="secondary">סה"כ הוצאות</Typography>
        <Typography variant="h4">₪ {summary.totalExpense?.toLocaleString() ?? 0}</Typography>
      </Box>
      <Box flex={1} textAlign="center">
        <Typography variant="h6" color="success.main">רווח</Typography>
        <Typography variant="h4">₪ {(summary.profit ?? summary.totalIncome - summary.totalExpense).toLocaleString()}</Typography>
      </Box>
    </Stack>
  </Paper>
);

export default ReportSummary;
