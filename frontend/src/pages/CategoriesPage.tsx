import React, { useEffect, useState } from 'react';
import { Box, Typography, Paper, Snackbar, Alert } from '@mui/material';
import { Category } from '../types/category';
import axios from 'axios';

import CategoryTable from '../components/CategoryTable';
import UniversalLoader from '../components/UniversalLoader';

const CategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [snackbar, setSnackbar] = useState<{open: boolean, message: string, severity: 'success'|'error'}>({open: false, message: '', severity: 'success'});
  const [newCategory, setNewCategory] = useState('');

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/categories');
      setCategories(res.data);
    } catch {
      setSnackbar({open: true, message: 'שגיאה בטעינת קטגוריות', severity: 'error'});
    } finally {
      setLoading(false);
    }
  };

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.post('/api/categories', { name: newCategory });
      setSnackbar({open: true, message: 'הקטגוריה נוספה בהצלחה', severity: 'success'});
      setNewCategory('');
      fetchCategories();
    } catch {
      setSnackbar({open: true, message: 'שגיאה בהוספת קטגוריה', severity: 'error'});
    }
  };

  const handleDeleteCategory = async (id: string) => {
    try {
      await axios.delete(`/api/categories/${id}`);
      setSnackbar({open: true, message: 'הקטגוריה נמחקה', severity: 'success'});
      fetchCategories();
    } catch {
      setSnackbar({open: true, message: 'שגיאה במחיקת קטגוריה', severity: 'error'});
    }
  };

  return (
    <Box>
      <Typography variant="h4" align="right" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
        קטגוריות
      </Typography>
      <Paper sx={{ p: 2, mb: 3 }}>
        <form onSubmit={handleAddCategory} style={{ display: 'flex', gap: 8 }}>
          <input
            type="text"
            placeholder="שם קטגוריה"
            value={newCategory}
            onChange={e => setNewCategory(e.target.value)}
            style={{ flex: 1, fontSize: 18, padding: 8 }}
            required
          />
          <button type="submit" style={{ fontSize: 18, padding: '8px 24px', background: '#1976d2', color: '#fff', border: 'none', borderRadius: 4 }}>
            הוסף
          </button>
        </form>
      </Paper>
      {loading ? (
        <UniversalLoader text="טוען נתונים..." />
      ) : (
        <CategoryTable data={categories} onDelete={handleDeleteCategory} />
      )}
      <Snackbar open={snackbar.open} autoHideDuration={3000} onClose={()=>setSnackbar({...snackbar, open:false})} anchorOrigin={{vertical:'top',horizontal:'center'}}>
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>{snackbar.message}</Alert>
      </Snackbar>
    </Box>
  );
};

export default CategoriesPage;
