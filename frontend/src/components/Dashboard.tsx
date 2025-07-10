
import React, { useEffect, useState } from 'react';
import Grid from '@mui/material/Grid';
import { Box, CircularProgress, Fade } from '@mui/material';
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
    return <Box display="flex" justifyContent="center" alignItems="center" minHeight={400}><CircularProgress /></Box>;
  }
  if (error) {
    return <Box textAlign="center" color="error.main" mt={4}>{error}</Box>;
  }

  return (
    <Fade in>
      <Box sx={{ mt: 2 }}>
        <QuickLinks />
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mb: 2 }}>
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
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 1 }}>
          <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 65%' }, minWidth: 280 }}>
            <DashboardChart
              labels={[`ינואר`, `פברואר`, `מרץ`, `אפריל`, `מאי`, `יוני`, `יולי`, `אוגוסט`, `ספטמבר`, `אוקטובר`, `נובמבר`, `דצמבר`]}
              incomeData={data?.monthlyIncome || []}
              expenseData={data?.monthlyExpense || []}
              title="הכנסות מול הוצאות (חודשי)"
              height={320}
            />
          </Box>
          <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 33%' }, minWidth: 220 }}>
            <TopCustomers customers={data?.topCustomers || []} />
            <Box mt={2} />
            <TopCategories categories={data?.topExpenseCategories || []} />
          </Box>
        </Box>
      </Box>
    </Fade>
  );
};

export default Dashboard;
