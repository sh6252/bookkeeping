import React, { useEffect, useState } from 'react';
import CustomerForm from '../components/CustomerForm';
import { Box, Typography, Paper, Snackbar, Alert } from '@mui/material';
import { Customer } from '../types/customer';
import axios from 'axios';

import CustomerTable from '../components/CustomerTable';
import UniversalLoader from '../components/UniversalLoader';

const CustomersPage: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [snackbar, setSnackbar] = useState<{open: boolean, message: string, severity: 'success'|'error'}>({open: false, message: '', severity: 'success'});

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/customers');
      setCustomers(res.data);
    } catch {
      setSnackbar({open: true, message: 'שגיאה בטעינת לקוחות', severity: 'error'});
    } finally {
      setLoading(false);
    }
  };

  const handleAddCustomer = async (data: Customer) => {
    try {
      await axios.post('/api/customers', data);
      setSnackbar({open: true, message: 'הלקוח נוסף בהצלחה', severity: 'success'});
      fetchCustomers();
    } catch {
      setSnackbar({open: true, message: 'שגיאה בהוספת לקוח', severity: 'error'});
    }
  };

  const handleDeleteCustomer = async (id: string) => {
    try {
      await axios.delete(`/api/customers/${id}`);
      setSnackbar({open: true, message: 'הלקוח נמחק', severity: 'success'});
      fetchCustomers();
    } catch {
      setSnackbar({open: true, message: 'שגיאה במחיקת לקוח', severity: 'error'});
    }
  };

  return (
    <Box>
      <Typography variant="h4" align="right" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
        לקוחות
      </Typography>
      <Paper sx={{ p: 2, mb: 3 }}>
        <CustomerForm onSubmit={handleAddCustomer} />
      </Paper>
      {loading ? (
        <UniversalLoader text="טוען נתונים..." />
      ) : (
        <CustomerTable data={customers} onDelete={handleDeleteCustomer} />
      )}
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={()=>setSnackbar({...snackbar, open:false})} anchorOrigin={{vertical:'top',horizontal:'center'}}>
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
};

export default CustomersPage;
