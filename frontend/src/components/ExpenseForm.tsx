import React from 'react';
import { Box, TextField, MenuItem, Button, Paper, Stack, Typography, Divider, InputAdornment, Tooltip } from '@mui/material';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import BusinessIcon from '@mui/icons-material/Business';
import CategoryIcon from '@mui/icons-material/Category';
import SaveIcon from '@mui/icons-material/Save';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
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
  const { register, handleSubmit, reset, watch, formState } = useForm<Expense>({ defaultValues });
  const { errors, isSubmitting } = formState;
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
    <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, mb: 2, background: '#f8fafd', borderRadius: 4 }}>
      <Typography variant="h5" color="secondary" fontWeight={700} mb={2} display="flex" alignItems="center" gap={1}>
        <ReceiptLongIcon color="secondary" fontSize="large" /> טופס הוצאה
      </Typography>
      <Divider sx={{ mb: 2 }} />
      <Box component="form" onSubmit={handleSubmit(handleFormSubmit)} sx={{ mt: 2 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
          <Tooltip title="מספר אסמכתא ייחודי" arrow>
            <TextField
              label="מספר אסמכתא"
              fullWidth
              {...register('referenceNumber', { required: 'שדה חובה' })}
              error={!!errors.referenceNumber}
              helperText={errors.referenceNumber?.message}
              InputProps={{ startAdornment: <InputAdornment position="start"><ReceiptLongIcon color="action" /></InputAdornment> }}
              aria-label="מספר אסמכתא"
            />
          </Tooltip>
          <Tooltip title="תאריך הוצאה" arrow>
            <TextField
              label="תאריך"
              type="date"
              fullWidth
              InputLabelProps={{ shrink: true }}
              {...register('date', { required: 'שדה חובה' })}
              error={!!errors.date}
              helperText={errors.date?.message}
              InputProps={{ startAdornment: <InputAdornment position="start"><CalendarTodayIcon color="action" /></InputAdornment> }}
              aria-label="תאריך"
            />
          </Tooltip>
        </Stack>
        <Divider sx={{ my: 2 }} />
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
          <Tooltip title="בחר ספק" arrow>
            <TextField
              label="ספק"
              fullWidth
              {...register('supplier', { required: 'שדה חובה' })}
              error={!!errors.supplier}
              helperText={errors.supplier?.message}
              InputProps={{ startAdornment: <InputAdornment position="start"><BusinessIcon color="action" /></InputAdornment> }}
              aria-label="ספק"
            />
          </Tooltip>
          <Tooltip title="בחר קטגוריה" arrow>
            <TextField
              label="קטגוריה"
              fullWidth
              {...register('category', { required: 'שדה חובה' })}
              error={!!errors.category}
              helperText={errors.category?.message}
              InputProps={{ startAdornment: <InputAdornment position="start"><CategoryIcon color="secondary" /></InputAdornment> }}
              aria-label="קטגוריה"
            />
          </Tooltip>
        </Stack>
        <Divider sx={{ my: 2 }} />
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
          <Tooltip title="סכום כולל מע׳מ" arrow>
            <TextField
              label="סכום"
              type="number"
              fullWidth
              {...register('amount', { required: 'שדה חובה', min: 0 })}
              error={!!errors.amount}
              helperText={errors.amount?.message}
              InputProps={{ startAdornment: <InputAdornment position="start"><AttachMoneyIcon color="success" /></InputAdornment> }}
              aria-label="סכום"
            />
          </Tooltip>
          <Tooltip title="מע׳מ בשקלים" arrow>
            <TextField
              label={'מע׳מ'}
              type="number"
              fullWidth
              {...register('vat', { required: 'שדה חובה', min: 0 })}
              error={!!errors.vat}
              helperText={errors.vat?.message}
              InputProps={{ startAdornment: <InputAdornment position="start"><AttachMoneyIcon color="secondary" /></InputAdornment> }}
              aria-label="מע׳מ"
            />
          </Tooltip>
        </Stack>
        <Divider sx={{ my: 2 }} />
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
          <Tooltip title="בחר אופן תשלום" arrow>
            <TextField
              select
              label="אופן תשלום"
              fullWidth
              {...register('paymentType', { required: 'שדה חובה' })}
              error={!!errors.paymentType}
              helperText={errors.paymentType?.message}
              aria-label="אופן תשלום"
            >
              {paymentTypes.map((option) => (
                <MenuItem key={option.value} value={option.value}>{option.label}</MenuItem>
              ))}
            </TextField>
          </Tooltip>
          <Tooltip title="מספר אסמכתא נוסף (אופציונלי)" arrow>
            <TextField
              label="אסמכתא"
              fullWidth
              {...register('document')}
              InputProps={{ startAdornment: <InputAdornment position="start"><ReceiptLongIcon color="disabled" /></InputAdornment> }}
              aria-label="אסמכתא"
            />
          </Tooltip>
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
        <Box sx={{ mt: 3 }}>
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{ fontWeight: 'bold', py: 1.5 }}
            startIcon={<SaveIcon />}
            aria-label="שמור הוצאה"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'שומר...' : 'שמור'}
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

export default ExpenseForm;
