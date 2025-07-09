import React from 'react';
import { Box, TextField, Button, Paper, Stack, Typography } from '@mui/material';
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
    <Paper elevation={2} sx={{ p: 2, mb: 2 }}>
      <Box component="form" onSubmit={handleSubmit(handleFormSubmit)} sx={{ mt: 2 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
          <TextField
            label="שם ספק"
            fullWidth
            {...register('name', { required: 'שדה חובה' })}
            error={!!errors.name}
            helperText={errors.name?.message}
          />
          <TextField
            label="טלפון"
            fullWidth
            {...register('phone')}
          />
        </Stack>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mt: 2 }}>
          <TextField
            label="אימייל"
            type="email"
            fullWidth
            {...register('email')}
          />
          <TextField
            label="כתובת"
            fullWidth
            {...register('address')}
          />
        </Stack>
        <Box sx={{ mt: 2 }}>
          <Button type="submit" variant="contained" color="primary" fullWidth sx={{ fontWeight: 'bold', py: 1.5 }}>
            שמור
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

export default SupplierForm;
