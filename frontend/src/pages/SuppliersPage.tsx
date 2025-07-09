import React, { useEffect, useState } from 'react';
import SupplierForm from '../components/SupplierForm';
import { Box, Typography, Paper, Snackbar, Alert } from '@mui/material';
import { Supplier } from '../types/supplier';
import axios from 'axios';

import SupplierTable from '../components/SupplierTable';
import UniversalLoader from '../components/UniversalLoader';

const SuppliersPage: React.FC = () => {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [snackbar, setSnackbar] = useState<{open: boolean, message: string, severity: 'success'|'error'}>({open: false, message: '', severity: 'success'});

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const fetchSuppliers = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/suppliers');
      setSuppliers(res.data);
    } catch {
      setSnackbar({open: true, message: 'שגיאה בטעינת ספקים', severity: 'error'});
    } finally {
      setLoading(false);
    }
  };

  const handleAddSupplier = async (data: Supplier) => {
    try {
      await axios.post('/api/suppliers', data);
      setSnackbar({open: true, message: 'הספק נוסף בהצלחה', severity: 'success'});
      fetchSuppliers();
    } catch {
      setSnackbar({open: true, message: 'שגיאה בהוספת ספק', severity: 'error'});
    }
  };

  const handleDeleteSupplier = async (id: string) => {
    try {
      await axios.delete(`/api/suppliers/${id}`);
      setSnackbar({open: true, message: 'הספק נמחק', severity: 'success'});
      fetchSuppliers();
    } catch {
      setSnackbar({open: true, message: 'שגיאה במחיקת ספק', severity: 'error'});
    }
  };

  return (
    <Box>
      <Typography variant="h4" align="right" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
        ספקים
      </Typography>
      <Paper sx={{ p: 2, mb: 3 }}>
        <SupplierForm onSubmit={handleAddSupplier} />
      </Paper>
      {loading ? (
        <UniversalLoader text="טוען נתונים..." />
      ) : (
        <SupplierTable data={suppliers} onDelete={handleDeleteSupplier} />
      )}
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={()=>setSnackbar({...snackbar, open:false})} anchorOrigin={{vertical:'top',horizontal:'center'}}>
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
};

export default SuppliersPage;
