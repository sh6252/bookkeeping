import React from 'react';
import { Box, TextField, MenuItem, Button } from '@mui/material';
// import Grid from '@mui/material/Grid';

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
    <Box component="form" onSubmit={handleSubmit} sx={{ mb: 2, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
      <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 23%' }, minWidth: 180 }}>
        <TextField label="מתאריך" type="date" name="from" fullWidth InputLabelProps={{ shrink: true }} value={filters.from} onChange={handleChange} />
      </Box>
      <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 23%' }, minWidth: 180 }}>
        <TextField label="עד תאריך" type="date" name="to" fullWidth InputLabelProps={{ shrink: true }} value={filters.to} onChange={handleChange} />
      </Box>
      <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 15%' }, minWidth: 140 }}>
        <TextField label="לקוח" name="customer" fullWidth value={filters.customer} onChange={handleChange} />
      </Box>
      <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 15%' }, minWidth: 140 }}>
        <TextField label="קטגוריה" name="category" fullWidth value={filters.category} onChange={handleChange} />
      </Box>
      <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 15%' }, minWidth: 140 }}>
        <TextField select label="אופן תשלום" name="paymentType" fullWidth value={filters.paymentType} onChange={handleChange}>
          {paymentTypes.map((option) => (
            <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
          ))}
        </TextField>
      </Box>
      <Box sx={{ flex: { xs: '1 1 100%', md: '1 1 100%' }, minWidth: 140 }}>
        <Button type="submit" variant="contained" color="primary" fullWidth>
          סנן
        </Button>
      </Box>
    </Box>
  );
};

export default ReportFilters;
