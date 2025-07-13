import React, { useEffect, useState } from 'react';

import { Box, Typography, Paper, Stack, Button, Snackbar, Alert, Divider, Tooltip, Slide } from '@mui/material';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import axios from 'axios';
import ReportSummary from '../components/ReportSummary';
import ReportFilters from '../components/ReportFilters';
import DashboardChart from '../components/DashboardChart';
import UniversalLoader from '../components/UniversalLoader';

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

  const handleExportPDF = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/reports/pdf', {
        params: filters,
        responseType: 'blob',
      });
      const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'דוח_הכנסות_הוצאות.pdf');
      document.body.appendChild(link);
      link.click();
      link.parentNode?.removeChild(link);
      setSnackbar({open: true, message: 'הדוח ירד בהצלחה כ-PDF', severity: 'success'});
    } catch (err) {
      setSnackbar({open: true, message: 'שגיאה ביצירת PDF', severity: 'error'});
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: theme => theme.palette.background.default,
        p: { xs: 1, sm: 2, md: 4 },
        borderRadius: 3,
        boxShadow: 0,
      }}
    >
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
          <PictureAsPdfIcon sx={{ color: 'secondary.main', fontSize: 36, ml: 1 }} />
          דוחות
        </Typography>
        <Tooltip title="ייצוא דוח כ-PDF" arrow>
          <span>
            <Button
              variant="contained"
              color="secondary"
              startIcon={<PictureAsPdfIcon />}
              onClick={handleExportPDF}
              sx={{ fontWeight: 'bold', minWidth: 140, boxShadow: 2, borderRadius: 2, px: 3, py: 1, fontSize: 18, letterSpacing: 0.5, transition: 'background 0.2s, box-shadow 0.2s', '&:hover': { background: 'linear-gradient(90deg, #f8ffae 0%, #43c6ac 100%)', color: 'primary.dark' } }}
              aria-label="ייצוא דוח PDF"
              tabIndex={0}
              disabled={loading}
            >
              {loading ? 'מייצא...' : 'ייצוא PDF'}
            </Button>
          </span>
        </Tooltip>
      </Stack>
      <Paper sx={{
        p: { xs: 1.5, sm: 2.5 },
        mb: 3,
        borderRadius: 3,
        boxShadow: 2,
        bgcolor: 'background.paper',
        position: 'relative',
        overflow: 'hidden',
        transition: 'box-shadow 0.3s',
        '&:hover': { boxShadow: 6, borderColor: 'info.light' },
      }}>
        <Box sx={{ position: 'absolute', top: 0, left: 0, width: 6, height: '100%', bgcolor: 'info.light', opacity: 0.13, borderTopLeftRadius: 12, borderBottomLeftRadius: 12, transition: 'opacity 0.3s' }} />
        <Box sx={{ position: 'absolute', bottom: 0, right: 0, width: '100%', height: 5, bgcolor: 'info.light', opacity: 0.07, borderBottomLeftRadius: 12, borderBottomRightRadius: 12 }} />
        <ReportFilters onFilter={setFilters} />
      </Paper>
      <Divider sx={{ mb: 3, borderColor: 'divider', mx: -2 }} />
      {loading ? (
        <UniversalLoader text="טוען דוחות..." />
      ) : (
        <Stack spacing={3}>
          <Paper sx={{
            p: { xs: 1.5, sm: 2.5 },
            borderRadius: 3,
            boxShadow: 1,
            bgcolor: 'background.paper',
            position: 'relative',
            overflow: 'hidden',
            transition: 'box-shadow 0.3s',
            '&:hover': { boxShadow: 6, borderColor: 'primary.light' },
          }}>
            <Box sx={{ position: 'absolute', top: 0, right: 0, width: 8, height: '100%', bgcolor: 'primary.light', opacity: 0.13, borderTopRightRadius: 12, borderBottomRightRadius: 12, transition: 'opacity 0.3s' }} />
            <Box sx={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: 6, bgcolor: 'success.light', opacity: 0.09, borderBottomLeftRadius: 12, borderBottomRightRadius: 12 }} />
            <Box sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: 'stretch',
              gap: { xs: 2, sm: 4 },
              width: '100%',
              justifyContent: 'space-between',
            }}>
              <ReportSummary summary={summary || { totalIncome: 0, totalExpense: 0 }} />
              <Box sx={{
                display: { xs: 'none', sm: 'flex' },
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                minWidth: 120,
                px: 2,
                color: 'primary.light',
                fontWeight: 'bold',
                fontSize: 18,
                letterSpacing: 1,
                opacity: 0.7,
                userSelect: 'none',
              }}>
                {/* פס אנכי דקורטיבי לצד הסיכום */}
                <Box sx={{ width: 4, height: 60, bgcolor: 'primary.light', borderRadius: 2, mb: 1 }} />
                סיכום
              </Box>
            </Box>
          </Paper>
          <Divider sx={{ my: 1, borderColor: 'divider', mx: -2 }} />
          {chartData && chartData.labels && chartData.labels.length > 0 ? (
            <Paper sx={{
              p: { xs: 1.5, sm: 2.5 },
              borderRadius: 3,
              boxShadow: 1,
              bgcolor: 'background.paper',
              position: 'relative',
              overflow: 'hidden',
              transition: 'box-shadow 0.3s',
              '&:hover': { boxShadow: 6, borderColor: 'secondary.light' },
            }}>
              <Box sx={{ position: 'absolute', top: 0, left: 0, width: 8, height: '100%', bgcolor: 'secondary.light', opacity: 0.13, borderTopLeftRadius: 12, borderBottomLeftRadius: 12, transition: 'opacity 0.3s' }} />
              <Box sx={{ position: 'absolute', top: 0, right: 0, width: '100%', height: 6, bgcolor: 'warning.light', opacity: 0.09, borderTopLeftRadius: 12, borderTopRightRadius: 12 }} />
              <Box sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: 'stretch',
                gap: { xs: 2, sm: 4 },
                width: '100%',
                justifyContent: 'space-between',
              }}>
                <DashboardChart
                  labels={chartData.labels || []}
                  incomeData={chartData.incomeData || []}
                  expenseData={chartData.expenseData || []}
                  title={chartData.title}
                  height={350}
                />
                <Box sx={{
                  display: { xs: 'none', sm: 'flex' },
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  minWidth: 120,
                  px: 2,
                  color: 'secondary.light',
                  fontWeight: 'bold',
                  fontSize: 18,
                  letterSpacing: 1,
                  opacity: 0.7,
                  userSelect: 'none',
                }}>
                  {/* פס אנכי דקורטיבי לצד הגרף */}
                  <Box sx={{ width: 4, height: 60, bgcolor: 'secondary.light', borderRadius: 2, mb: 1 }} />
                  גרף
                </Box>
              </Box>
            </Paper>
          ) : (
            <Box sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: 'stretch',
              gap: { xs: 2, sm: 4 },
              width: '100%',
              justifyContent: 'space-between',
              textAlign: 'center',
              color: 'text.secondary',
              py: 4,
              fontSize: 18,
              bgcolor: 'background.paper',
              borderRadius: 3,
              boxShadow: 1,
              position: 'relative',
              overflow: 'hidden',
              transition: 'box-shadow 0.3s',
              '&:hover': { boxShadow: 6, borderColor: 'grey.300' },
            }}>
              <Box sx={{ position: 'absolute', top: 0, left: 0, width: 8, height: '100%', bgcolor: 'grey.300', opacity: 0.13, borderTopLeftRadius: 12, borderBottomLeftRadius: 12, transition: 'opacity 0.3s' }} />
              <Box sx={{ position: 'absolute', bottom: 0, right: 0, width: '100%', height: 6, bgcolor: 'grey.100', opacity: 0.09, borderBottomLeftRadius: 12, borderBottomRightRadius: 12 }} />
              <Box sx={{ flex: 1 }}>
                לא נמצאו נתונים להצגה בדוח זה.
              </Box>
              <Box sx={{
                display: { xs: 'none', sm: 'flex' },
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                minWidth: 120,
                px: 2,
                color: 'grey.400',
                fontWeight: 'bold',
                fontSize: 18,
                letterSpacing: 1,
                opacity: 0.7,
                userSelect: 'none',
              }}>
                {/* פס אנכי דקורטיבי לצד empty state */}
                <Box sx={{ width: 4, height: 60, bgcolor: 'grey.300', borderRadius: 2, mb: 1 }} />
                אין גרף
              </Box>
            </Box>
          )}
        </Stack>
      )}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        TransitionComponent={Slide}
        sx={{ direction: 'rtl' }}
      >
        <Alert
          severity={snackbar.severity}
          sx={{ width: '100%', fontWeight: 'bold', fontSize: 16, letterSpacing: 0.5 }}
          variant="filled"
          aria-live="polite"
          iconMapping={{
            success: <PictureAsPdfIcon color="success" sx={{ fontSize: 28 }} />, // דוגמה לאייקון מותאם
            error: <PictureAsPdfIcon color="error" sx={{ fontSize: 28 }} />, // אפשר להחליף לאייקון אחר
            info: <PictureAsPdfIcon color="info" sx={{ fontSize: 28 }} />,
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ReportsPage;
