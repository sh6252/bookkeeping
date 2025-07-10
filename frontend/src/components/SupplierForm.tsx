import React from 'react';
import { Box, TextField, Button, Paper, Stack, Typography, Divider, InputAdornment, Tooltip } from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import HomeIcon from '@mui/icons-material/Home';
import SaveIcon from '@mui/icons-material/Save';
import { useForm } from 'react-hook-form';
import { Supplier } from '../types/supplier';

const SupplierForm: React.FC<{ onSubmit: (data: Supplier) => void, defaultValues?: Partial<Supplier> }> = ({ onSubmit, defaultValues }) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<Supplier>({ defaultValues });

  React.useEffect(() => {
    if (defaultValues) reset(defaultValues);
  }, [defaultValues, reset]);

  const handleFormSubmit = (data: Supplier) => {
    onSubmit(data);
    reset();
  };

  return (
    <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, mb: 2, background: '#f8fafd', borderRadius: 4 }}>
      <Typography variant="h5" color="secondary" fontWeight={700} mb={2} display="flex" alignItems="center" gap={1}>
        <BusinessIcon color="secondary" fontSize="large" /> טופס ספק
      </Typography>
      <Divider sx={{ mb: 2 }} />
      <Box component="form" onSubmit={handleSubmit(handleFormSubmit)} sx={{ mt: 2 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
          <Tooltip title="שם מלא של הספק" arrow>
            <TextField
              label="שם ספק"
              fullWidth
              {...register('name', { required: 'שדה חובה' })}
              error={!!errors.name}
              helperText={errors.name?.message}
              InputProps={{ startAdornment: <InputAdornment position="start"><BusinessIcon color="action" /></InputAdornment> }}
              aria-label="שם ספק"
            />
          </Tooltip>
          <Tooltip title="טלפון ליצירת קשר" arrow>
            <TextField
              label="טלפון"
              fullWidth
              {...register('phone')}
              InputProps={{ startAdornment: <InputAdornment position="start"><PhoneIcon color="action" /></InputAdornment> }}
              aria-label="טלפון"
            />
          </Tooltip>
        </Stack>
        <Divider sx={{ my: 2 }} />
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
          <Tooltip title="אימייל הספק" arrow>
            <TextField
              label="אימייל"
              type="email"
              fullWidth
              {...register('email')}
              InputProps={{ startAdornment: <InputAdornment position="start"><EmailIcon color="action" /></InputAdornment> }}
              aria-label="אימייל"
            />
          </Tooltip>
          <Tooltip title="כתובת עסק/ספק" arrow>
            <TextField
              label="כתובת"
              fullWidth
              {...register('address')}
              InputProps={{ startAdornment: <InputAdornment position="start"><HomeIcon color="action" /></InputAdornment> }}
              aria-label="כתובת"
            />
          </Tooltip>
        </Stack>
        <Box sx={{ mt: 3 }}>
          <Button type="submit" variant="contained" color="primary" fullWidth sx={{ fontWeight: 'bold', py: 1.5 }} startIcon={<SaveIcon />} aria-label="שמור ספק">
            שמור
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

export default SupplierForm;
