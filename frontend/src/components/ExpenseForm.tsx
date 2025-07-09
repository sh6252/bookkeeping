import React from 'react';
import { Box, TextField, MenuItem, Button, Paper, Stack, Typography } from '@mui/material';
import { useForm } from 'react-hook-form';
import { Expense } from '../types/expense';
import FileUpload from './FileUpload';

const paymentTypes = [
  { value: 'cash', label: 'מזומן' },
  { value: 'credit', label: 'אשראי' },
  { value: 'check', label: 'צ׳ק' },
  { value: 'bank', label: 'העברה בנקאית' },
];

const ExpenseForm: React.FC<{ onSubmit: (data: Expense, file?: File) => void, defaultValues?: Partial<Expense> }> = ({ onSubmit, defaultValues }) => {
  const { register, handleSubmit, reset, watch, formState: { errors } } = useForm<Expense>({ defaultValues });
  const [file, setFile] = React.useState<File | undefined>();
  const paymentType = watch('paymentType');

  React.useEffect(() => {
    if (defaultValues) reset(defaultValues);
  }, [defaultValues, reset]);

  const handleFormSubmit = (data: Expense) => {
    onSubmit(data, file);
    reset();
    setFile(undefined);
  };

  return (
    <Paper elevation={2} sx={{ p: 2, mb: 2 }}>
      <Box component="form" onSubmit={handleSubmit(handleFormSubmit)} sx={{ mt: 2 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
          <TextField
            label="מספר אסמכתא"
            fullWidth
            {...register('referenceNumber', { required: 'שדה חובה' })}
            error={!!errors.referenceNumber}
            helperText={errors.referenceNumber?.message}
          />
          <TextField
            label="תאריך"
            type="date"
            fullWidth
            InputLabelProps={{ shrink: true }}
            {...register('date', { required: 'שדה חובה' })}
            error={!!errors.date}
            helperText={errors.date?.message}
          />
        </Stack>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mt: 2 }}>
          <TextField
            label="ספק"
            fullWidth
            {...register('supplier', { required: 'שדה חובה' })}
            error={!!errors.supplier}
            helperText={errors.supplier?.message}
          />
          <TextField
            label="קטגוריה"
            fullWidth
            {...register('category', { required: 'שדה חובה' })}
            error={!!errors.category}
            helperText={errors.category?.message}
          />
        </Stack>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mt: 2 }}>
          <TextField
            label="סכום"
            type="number"
            fullWidth
            {...register('amount', { required: 'שדה חובה', min: 0 })}
            error={!!errors.amount}
            helperText={errors.amount?.message}
          />
          <TextField
            label={'מע"מ'}
            type="number"
            fullWidth
            {...register('vat', { required: 'שדה חובה', min: 0 })}
            error={!!errors.vat}
            helperText={errors.vat?.message}
          />
        </Stack>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mt: 2 }}>
          <TextField
            select
            label="אופן תשלום"
            fullWidth
            {...register('paymentType', { required: 'שדה חובה' })}
            error={!!errors.paymentType}
            helperText={errors.paymentType?.message}
          >
            {paymentTypes.map((option) => (
              <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
            ))}
          </TextField>
          <TextField
            label="אסמכתא"
            fullWidth
            {...register('document')}
          />
        </Stack>

        {/* שדות דינמיים לפי אופן התשלום */}
        {paymentType === 'cash' && (
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mt: 2 }}>
            <TextField
              label="סכום מזומן"
              type="number"
              fullWidth
              {...register('paymentDetails.amount', { required: 'שדה חובה', min: 0 })}
              error={!!errors.paymentDetails && 'amount' in errors.paymentDetails}
              helperText={errors.paymentDetails && 'amount' in errors.paymentDetails ? (errors.paymentDetails['amount'] as any)?.message : ''}
            />
          </Stack>
        )}
        {paymentType === 'credit' && (
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mt: 2 }}>
            <TextField
              label="4 ספרות אחרונות"
              type="text"
              fullWidth
              {...register('paymentDetails.last4', { required: 'שדה חובה', minLength: 4, maxLength: 4 })}
              error={!!errors.paymentDetails && 'last4' in errors.paymentDetails}
              helperText={errors.paymentDetails && 'last4' in errors.paymentDetails ? (errors.paymentDetails['last4'] as any)?.message : ''}
            />
            <TextField
              label="סכום"
              type="number"
              fullWidth
              {...register('paymentDetails.amount', { required: 'שדה חובה', min: 0 })}
              error={!!errors.paymentDetails && 'amount' in errors.paymentDetails}
              helperText={errors.paymentDetails && 'amount' in errors.paymentDetails ? (errors.paymentDetails['amount'] as any)?.message : ''}
            />
            <TextField
              label="מספר תשלומים"
              type="number"
              fullWidth
              {...register('paymentDetails.installments', { required: 'שדה חובה', min: 1 })}
              error={!!errors.paymentDetails && 'installments' in errors.paymentDetails}
              helperText={errors.paymentDetails && 'installments' in errors.paymentDetails ? (errors.paymentDetails['installments'] as any)?.message : ''}
            />
          </Stack>
        )}
        {(paymentType === 'check' || paymentType === 'bank') && (
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2} sx={{ mt: 2 }}>
            <TextField
              label="מספר צ'ק/אסמכתא"
              type="text"
              fullWidth
              {...register('paymentDetails.checkNumber', { required: 'שדה חובה' })}
              error={!!errors.paymentDetails && 'checkNumber' in errors.paymentDetails}
              helperText={errors.paymentDetails && 'checkNumber' in errors.paymentDetails ? (errors.paymentDetails['checkNumber'] as any)?.message : ''}
            />
            <TextField
              label="מספר חשבון"
              type="text"
              fullWidth
              {...register('paymentDetails.accountNumber', { required: 'שדה חובה' })}
              error={!!errors.paymentDetails && 'accountNumber' in errors.paymentDetails}
              helperText={errors.paymentDetails && 'accountNumber' in errors.paymentDetails ? (errors.paymentDetails['accountNumber'] as any)?.message : ''}
            />
            <TextField
              label="מספר בנק"
              type="text"
              fullWidth
              {...register('paymentDetails.bankNumber', { required: 'שדה חובה' })}
              error={!!errors.paymentDetails && 'bankNumber' in errors.paymentDetails}
              helperText={errors.paymentDetails && 'bankNumber' in errors.paymentDetails ? (errors.paymentDetails['bankNumber'] as any)?.message : ''}
            />
            <TextField
              label="סכום"
              type="number"
              fullWidth
              {...register('paymentDetails.amount', { required: 'שדה חובה', min: 0 })}
              error={!!errors.paymentDetails && 'amount' in errors.paymentDetails}
              helperText={errors.paymentDetails && 'amount' in errors.paymentDetails ? (errors.paymentDetails['amount'] as any)?.message : ''}
            />
            <TextField
              label="תאריך פירעון"
              type="date"
              fullWidth
              InputLabelProps={{ shrink: true }}
              {...register('paymentDetails.dueDate', { required: 'שדה חובה' })}
              error={!!errors.paymentDetails && 'dueDate' in errors.paymentDetails}
              helperText={errors.paymentDetails && 'dueDate' in errors.paymentDetails ? (errors.paymentDetails['dueDate'] as any)?.message : ''}
            />
          </Stack>
        )}
        <FileUpload label="העלאת קובץ אסמכתא (אופציונלי)" onFileSelect={setFile} />
        {file && (
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            קובץ נבחר: {file.name}
          </Typography>
        )}
        <Box sx={{ mt: 2 }}>
          <Button type="submit" variant="contained" color="primary" fullWidth sx={{ fontWeight: 'bold', py: 1.5 }}>
            שמור
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

export default ExpenseForm;
