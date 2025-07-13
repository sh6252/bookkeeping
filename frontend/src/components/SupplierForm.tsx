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
  const { register, handleSubmit, reset, formState } = useForm<Supplier>({ defaultValues });
  const { errors, isSubmitting } = formState;

  React.useEffect(() => {
    if (defaultValues) reset(defaultValues);
  }, [defaultValues, reset]);

  const handleFormSubmit = (data: Supplier) => {
    onSubmit(data);
    reset();
  };

  return (
    <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, mb: 2, background: 'linear-gradient(135deg, #f8fafd 80%, #fce4ec 100%)', borderRadius: 4, boxShadow: 4, transition: 'box-shadow 0.3s', '&:hover': { boxShadow: 8 } }}>
      <Typography variant="h5" color="secondary" fontWeight={700} mb={2} display="flex" alignItems="center" gap={1} role="heading" aria-level={1}>
        <BusinessIcon color="secondary" fontSize="large" /> טופס ספק
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={1} id="supplier-form-desc">
        נא למלא את כל השדות הרלוונטיים. שדות חובה מסומנים ב-*. כל המידע נשמר באופן מאובטח.
      </Typography>
      <Divider sx={{ mb: 2 }} />
      <Box component="form" onSubmit={handleSubmit(handleFormSubmit)} sx={{ mt: 2 }} aria-describedby="supplier-form-desc">
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
          <Tooltip title="שם מלא של הספק" arrow>
            <TextField
              label="שם ספק *"
              fullWidth
              {...register('name', { required: 'שדה חובה' })}
              error={!!errors.name}
              helperText={errors.name?.message}
              InputProps={{ startAdornment: <InputAdornment position="start"><BusinessIcon color="action" /></InputAdornment> }}
              aria-label="שם ספק"
              aria-describedby={errors.name ? 'supplier-name-error' : undefined}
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
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 3 }}>
          <Button
            type="submit"
            variant="contained"
            color="secondary"
            startIcon={<SaveIcon />}
            sx={{ fontWeight: 'bold', borderRadius: 2, px: 4, py: 1.2, fontSize: 18, letterSpacing: 0.5, boxShadow: 2, transition: 'background 0.2s, box-shadow 0.2s, transform 0.1s', '&:hover': { background: 'linear-gradient(90deg, #f8ffae 0%, #f06292 100%)', color: 'secondary.dark', transform: 'scale(1.04)' }, minWidth: 160 }}
            aria-label="שמור ספק"
            tabIndex={0}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'שומר...' : 'שמור'}
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

export default SupplierForm;
