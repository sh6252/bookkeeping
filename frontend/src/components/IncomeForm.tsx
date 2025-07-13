import React from 'react';
import { Box, TextField, MenuItem, Button, Paper, Stack, Typography, Divider, InputAdornment, Tooltip } from '@mui/material';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import PersonIcon from '@mui/icons-material/Person';
import ReceiptIcon from '@mui/icons-material/Receipt';
import SaveIcon from '@mui/icons-material/Save';
import { useForm } from 'react-hook-form';
import { Income } from '../types/income';
import FileUpload from './FileUpload';

const paymentTypes = [
  { value: 'cash', label: 'מזומן' },
  { value: 'credit', label: 'אשראי' },
  { value: 'check', label: 'צ׳ק' },
  { value: 'bank', label: 'העברה בנקאית' },
];

const IncomeForm: React.FC<{ onSubmit: (data: Income, file?: File) => void, defaultValues?: Partial<Income> }> = ({ onSubmit, defaultValues }) => {

  const { register, handleSubmit, reset, watch, formState } = useForm<Income>({ defaultValues });
  const { errors, isSubmitting } = formState;
  const [file, setFile] = React.useState<File | undefined>();
  const paymentType = watch('paymentType');

  React.useEffect(() => {
    if (defaultValues) reset(defaultValues);
  }, [defaultValues, reset]);

  const handleFormSubmit = (data: Income) => {
    onSubmit(data, file);
    reset();
    setFile(undefined);
  };

  return (
    <Paper elevation={3} sx={{ p: { xs: 2, md: 4 }, mb: 2, background: '#f8fafd', borderRadius: 4 }}>
      <Typography variant="h5" color="primary" fontWeight={700} mb={2} display="flex" alignItems="center" gap={1}>
        <ReceiptIcon color="primary" fontSize="large" /> טופס הכנסה
      </Typography>
      <Divider sx={{ mb: 2 }} />
      <Box component="form" onSubmit={handleSubmit(handleFormSubmit)} sx={{ mt: 2 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
          <Tooltip title="מספר קבלה ייחודי" arrow>
            <TextField
              label="מספר קבלה"
              fullWidth
              {...register('receiptNumber', { required: 'שדה חובה' })}
              error={!!errors.receiptNumber}
              helperText={errors.receiptNumber?.message}
              InputProps={{ startAdornment: <InputAdornment position="start"><ReceiptIcon color="action" /></InputAdornment> }}
              aria-label="מספר קבלה"
            />
          </Tooltip>
          <Tooltip title="תאריך קבלה" arrow>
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
          <Tooltip title="בחר לקוח" arrow>
            <TextField
              label="לקוח"
              fullWidth
              {...register('customer', { required: 'שדה חובה' })}
              error={!!errors.customer}
              helperText={errors.customer?.message}
              InputProps={{ startAdornment: <InputAdornment position="start"><PersonIcon color="action" /></InputAdornment> }}
              aria-label="לקוח"
            />
          </Tooltip>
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
        </Stack>
        <Divider sx={{ my: 2 }} />
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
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
        </Stack>
        <Divider sx={{ my: 2 }} />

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
        <Box sx={{ mt: 2 }}>
          <TextField
            label="פרטים"
            fullWidth
            multiline
            rows={2}
            {...register('details')}
            aria-label="פרטים"
          />
        </Box>
        <FileUpload label="העלאת קובץ קבלה (אופציונלי)" onFileSelect={setFile} />
        {file && (
          <Typography variant="body2" color="primary" sx={{ mt: 1 }}>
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
            aria-label="שמור הכנסה"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'שומר...' : 'שמור'}
          </Button>
        </Box>
      </Box>
    </Paper>
  );
};

export default IncomeForm;
