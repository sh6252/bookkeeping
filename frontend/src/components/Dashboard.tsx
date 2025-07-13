
import React, { useEffect, useState } from 'react';
import { Box, CircularProgress, Fade, Paper, Typography, Divider, Tooltip, Stack } from '@mui/material';
import StatCard from './StatCard';
import QuickLinks from './QuickLinks';
import DashboardChart from './DashboardChart';
import TopCustomers from './TopCustomers';
import TopCategories from './TopCategories';
import { getReports } from '../api/reports';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import MoneyOffIcon from '@mui/icons-material/MoneyOff';
import ReceiptIcon from '@mui/icons-material/Receipt';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';

const Dashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    getReports({ summary: true })
      .then(res => {
        setData(res.data.data);
        setLoading(false);
      })
      .catch(() => {
        setError('שגיאה בטעינת נתוני דשבורד');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <Paper sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', minHeight: 320, bgcolor: 'background.paper', borderRadius: 4, boxShadow: 2 }}>
        <CircularProgress color="primary" sx={{ mb: 2 }} />
        <Typography variant="h6" color="text.secondary">טוען נתוני דשבורד...</Typography>
      </Paper>
    );
  }
  if (error) {
    return (
      <Paper sx={{ p: 4, textAlign: 'center', color: 'error.main', minHeight: 200, borderRadius: 4, boxShadow: 2 }}>
        <Typography variant="h6">{error}</Typography>
      </Paper>
    );
  }

  return (
    <Fade in>
      <Box sx={{ mt: 2, width: '100%', direction: 'rtl' }}>
        <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
          <Typography
            variant="h4"
            align="right"
            sx={{
              fontWeight: 'bold',
              letterSpacing: 1,
              color: 'primary.dark',
              textShadow: '0 2px 8px rgba(80,80,80,0.08)',
              display: 'flex',
              alignItems: 'center',
              gap: 1.5,
              userSelect: 'none',
            }}
          >
            דשבורד
          </Typography>
          <Tooltip title="קישורים מהירים" arrow>
            <Box>
              <QuickLinks />
            </Box>
          </Tooltip>
        </Stack>
        <Divider sx={{ mb: 3, borderColor: 'divider', mx: -2 }} />
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2, width: '100%' }}>
          <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 23%' }, minWidth: 180 }}>
            <StatCard title={'סה"כ הכנסות'} value={data.income?.total?.toLocaleString() ?? 0} color="#1976d2" icon={<TrendingUpIcon color="primary" />} />
          </Box>
          <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 23%' }, minWidth: 180 }}>
            <StatCard title={'סה"כ הוצאות'} value={data.expense?.total?.toLocaleString() ?? 0} color="#f50057" icon={<MoneyOffIcon color="error" />} />
          </Box>
          <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 23%' }, minWidth: 180 }}>
            <StatCard title={'רווח נטו'} value={(data?.profit ?? 0).toLocaleString()} color="#43a047" icon={<ReceiptIcon color="success" />} />
          </Box>
          <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 23%' }, minWidth: 180 }}>
            <StatCard title={'סה"כ עסקאות'} value={data?.totalTransactions ?? 0} color="#ffa000" icon={<EmojiEventsIcon color="warning" />} />
          </Box>
        </Box>
        <Divider sx={{ my: 2, borderColor: 'divider', mx: -2 }} />
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 1, width: '100%' }}>
          <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 65%' }, minWidth: 280, position: 'relative' }}>
            {/* פס צבע דקורטיבי לצד הגרף */}
            <Box sx={{ position: 'absolute', top: 0, left: 0, width: 6, height: '100%', bgcolor: 'info.light', opacity: 0.13, borderTopLeftRadius: 12, borderBottomLeftRadius: 12, transition: 'opacity 0.3s' }} />
            <DashboardChart
              labels={[`ינואר`, `פברואר`, `מרץ`, `אפריל`, `מאי`, `יוני`, `יולי`, `אוגוסט`, `ספטמבר`, `אוקטובר`, `נובמבר`, `דצמבר`]}
              incomeData={data?.monthlyIncome || []}
              expenseData={data?.monthlyExpense || []}
              title="הכנסות מול הוצאות (חודשי)"
              height={320}
            />
          </Box>
          <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 33%' }, minWidth: 220, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Paper sx={{ p: 2, borderRadius: 3, boxShadow: 1, bgcolor: 'background.paper', mb: 2, minHeight: 180, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
              <TopCustomers customers={data?.topCustomers || []} />
            </Paper>
            <Paper sx={{ p: 2, borderRadius: 3, boxShadow: 1, bgcolor: 'background.paper', minHeight: 180, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
              <TopCategories categories={data?.topExpenseCategories || []} />
            </Paper>
          </Box>
        </Box>
      </Box>
    </Fade>
  );
};

export default Dashboard;
