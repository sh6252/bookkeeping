import React from 'react';
import { Box, Grid, TextField, MenuItem, Button } from '@mui/material';

interface ReportFiltersProps {
  onFilter: (filters: any) => void;
}

const paymentTypes = [
  { value: '', label: 'הכל' },
  { value: 'cash', label: 'מזומן' },
  { value: 'credit', label: 'אשראי' },
  { value: 'check', label: 'צ׳ק' },
  { value: 'bank', label: 'העברה בנקאית' },
];

const ReportFilters: React.FC<ReportFiltersProps> = ({ onFilter }) => {
  const [filters, setFilters] = React.useState({
    from: '',
    to: '',
    customer: '',
    category: '',
    paymentType: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onFilter(filters);
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 2 }}>
      <Grid container spacing={2}>
        <Grid item xs={12} md={3}>
          <TextField label="מתאריך" type="date" name="from" fullWidth InputLabelProps={{ shrink: true }} value={filters.from} onChange={handleChange} />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField label="עד תאריך" type="date" name="to" fullWidth InputLabelProps={{ shrink: true }} value={filters.to} onChange={handleChange} />
        </Grid>
        <Grid item xs={12} md={2}>
          <TextField label="לקוח" name="customer" fullWidth value={filters.customer} onChange={handleChange} />
        </Grid>
        <Grid item xs={12} md={2}>
          <TextField label="קטגוריה" name="category" fullWidth value={filters.category} onChange={handleChange} />
        </Grid>
        <Grid item xs={12} md={2}>
          <TextField select label="אופן תשלום" name="paymentType" fullWidth value={filters.paymentType} onChange={handleChange}>
            {paymentTypes.map((option) => (
              <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
            ))}
          </TextField>
        </Grid>
        <Grid item xs={12} md={12}>
          <Button type="submit" variant="contained" color="primary" fullWidth>
            סנן
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ReportFilters;
