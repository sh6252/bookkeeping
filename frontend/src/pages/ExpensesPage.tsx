import React, { useEffect, useState } from 'react';
import ExpenseForm from '../components/ExpenseForm';
import { Box, Typography, Paper, Snackbar, Alert } from '@mui/material';
import { Expense } from '../types/expense';
import axios from 'axios';

import ExpenseTable from '../components/ExpenseTable';
import UniversalLoader from '../components/UniversalLoader';

const ExpensesPage: React.FC = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [snackbar, setSnackbar] = useState<{open: boolean, message: string, severity: 'success'|'error'}>({open: false, message: '', severity: 'success'});

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/expenses');
      setExpenses(res.data);
    } catch {
      setSnackbar({open: true, message: 'שגיאה בטעינת הוצאות', severity: 'error'});
    } finally {
      setLoading(false);
    }
  };

  const handleAddExpense = async (data: Expense) => {
    try {
      await axios.post('/api/expenses', data);
      setSnackbar({open: true, message: 'ההוצאה נוספה בהצלחה', severity: 'success'});
      fetchExpenses();
    } catch {
      setSnackbar({open: true, message: 'שגיאה בהוספת הוצאה', severity: 'error'});
    }
  };

  const handleDeleteExpense = async (id: string) => {
    try {
      await axios.delete(`/api/expenses/${id}`);
      setSnackbar({open: true, message: 'ההוצאה נמחקה', severity: 'success'});
      fetchExpenses();
    } catch {
      setSnackbar({open: true, message: 'שגיאה במחיקת הוצאה', severity: 'error'});
    }
  };

  return (
    <Box>
      <Typography variant="h4" align="right" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
        הוצאות
      </Typography>
      <Paper sx={{ p: 2, mb: 3 }}>
        <ExpenseForm onSubmit={handleAddExpense} />
      </Paper>
      {loading ? (
        <UniversalLoader text="טוען נתונים..." />
      ) : (
        <ExpenseTable data={expenses} onDelete={handleDeleteExpense} />
      )}
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={()=>setSnackbar({...snackbar, open:false})} anchorOrigin={{vertical:'top',horizontal:'center'}}>
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
};

export default ExpensesPage;
