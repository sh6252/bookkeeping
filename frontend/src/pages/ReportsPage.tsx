import React, { useEffect, useState } from 'react';
import ReportFilters from '../components/ReportFilters';
import DashboardChart from '../components/DashboardChart';
import { Box, Typography, Paper, Stack, Button } from '@mui/material';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import axios from 'axios';

import ReportSummary from '../components/ReportSummary';
import ReportFilters from '../components/ReportFilters';
import DashboardChart from '../components/DashboardChart';
import UniversalLoader from '../components/UniversalLoader';
import { Snackbar, Alert } from '@mui/material';

const ReportsPage: React.FC = () => {
  const [summary, setSummary] = useState<any>(null);
  const [filters, setFilters] = useState<any>({});
  const [chartData, setChartData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [snackbar, setSnackbar] = useState<{open: boolean, message: string, severity: 'success'|'error'|'info'}>({open: false, message: '', severity: 'success'});

  useEffect(() => {
    fetchAll();
  }, [filters]);

  const fetchAll = async () => {
    setLoading(true);
    try {
      await Promise.all([fetchSummary(), fetchChartData()]);
    } catch {
      setSnackbar({open: true, message: 'שגיאה בטעינת דוחות', severity: 'error'});
    } finally {
      setLoading(false);
    }
  };

  const fetchSummary = async () => {
    const res = await axios.get('/api/reports/summary', { params: filters });
    setSummary(res.data);
  };
  const fetchChartData = async () => {
    const res = await axios.get('/api/reports/chart', { params: filters });
    setChartData(res.data);
  };

  const handleExportPDF = () => {
    // קריאה ל-API צד שרת שמייצר PDF, או שימוש ב-client jsPDF בעתיד
    setSnackbar({open: true, message: 'פיצ׳ר ייצוא PDF יתווסף בקרוב!', severity: 'info'});
  };

  return (
    <Box>
      <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h4" align="right" sx={{ fontWeight: 'bold' }}>
          דוחות
        </Typography>
        <Button
          variant="outlined"
          color="secondary"
          startIcon={<PictureAsPdfIcon />}
          onClick={handleExportPDF}
          sx={{ fontWeight: 'bold', minWidth: 140 }}
        >
          ייצוא PDF
        </Button>
      </Stack>
      <Paper sx={{ p: 2, mb: 3 }}>
        <ReportFilters onFilter={setFilters} />
      </Paper>
      {loading ? (
        <UniversalLoader text="טוען דוחות..." />
      ) : (
        <Stack spacing={3}>
          <ReportSummary summary={summary || { totalIncome: 0, totalExpense: 0 }} />
          {chartData && (
            <DashboardChart
              labels={chartData.labels || []}
              incomeData={chartData.incomeData || []}
              expenseData={chartData.expenseData || []}
              title={chartData.title}
              height={350}
            />
          )}
        </Stack>
      )}
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={()=>setSnackbar({...snackbar, open:false})} anchorOrigin={{vertical:'top',horizontal:'center'}}>
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
};

export default ReportsPage;
