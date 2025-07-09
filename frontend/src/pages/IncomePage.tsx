import React, { useEffect, useState } from 'react';
import IncomeForm from '../components/IncomeForm';
import { Box, Typography, Paper, Snackbar, Alert } from '@mui/material';
import { Income } from '../types/income';
import axios from 'axios';

import IncomeTable from '../components/IncomeTable';
import UniversalLoader from '../components/UniversalLoader';

const IncomePage: React.FC = () => {
  const [income, setIncome] = useState<Income[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [snackbar, setSnackbar] = useState<{open: boolean, message: string, severity: 'success'|'error'}>({open: false, message: '', severity: 'success'});

  useEffect(() => {
    fetchIncome();
  }, []);

  const fetchIncome = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/income');
      setIncome(res.data);
    } catch {
      setSnackbar({open: true, message: 'שגיאה בטעינת הכנסות', severity: 'error'});
    } finally {
      setLoading(false);
    }
  };

  const handleAddIncome = async (data: Income) => {
    try {
      await axios.post('/api/income', data);
      setSnackbar({open: true, message: 'ההכנסה נוספה בהצלחה', severity: 'success'});
      fetchIncome();
    } catch {
      setSnackbar({open: true, message: 'שגיאה בהוספת הכנסה', severity: 'error'});
    }
  };

  const handleDeleteIncome = async (id: string) => {
    try {
      await axios.delete(`/api/income/${id}`);
      setSnackbar({open: true, message: 'ההכנסה נמחקה', severity: 'success'});
      fetchIncome();
    } catch {
      setSnackbar({open: true, message: 'שגיאה במחיקת הכנסה', severity: 'error'});
    }
  };

  return (
    <Box>
      <Typography variant="h4" align="right" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
        הכנסות
      </Typography>
      <Paper sx={{ p: 2, mb: 3 }}>
        <IncomeForm onSubmit={handleAddIncome} />
      </Paper>
      {loading ? (
        <UniversalLoader text="טוען נתונים..." />
      ) : (
        <IncomeTable data={income} onDelete={handleDeleteIncome} />
      )}
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={()=>setSnackbar({...snackbar, open:false})} anchorOrigin={{vertical:'top',horizontal:'center'}}>
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
};

export default IncomePage;
