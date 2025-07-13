
import React, { useState, useMemo, useCallback } from 'react';
import { format } from 'date-fns';
import { he } from 'date-fns/locale';
import { Table, TableHead, TableRow, TableCell, TableBody, Paper, IconButton, Tooltip, CircularProgress, Typography, Box, Divider, Snackbar, Alert, TablePagination, TextField, Chip, TableFooter, TableSortLabel, Button } from '@mui/material';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import PaymentsIcon from '@mui/icons-material/Payments';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import ReceiptIcon from '@mui/icons-material/Receipt';
import PersonIcon from '@mui/icons-material/Person';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import DeleteIcon from '@mui/icons-material/Delete';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import { Income } from '../types/income';
import ConfirmDialog from './ConfirmDialog';


interface Props {
  data: Income[];
  onDelete?: (id: string) => void;
}

type Order = 'asc' | 'desc';
type SortableField = 'date' | 'amount' | 'customer' | 'vat' | 'paymentType' | 'receiptNumber';


const paymentTypeIcon = (type: string) => {
  switch (type) {
    case 'מזומן':
      return <PaymentsIcon color="success" sx={{ verticalAlign: 'middle' }} titleAccess="מזומן" />;
    case 'אשראי':
      return <CreditCardIcon color="primary" sx={{ verticalAlign: 'middle' }} titleAccess="אשראי" />;
    case 'העברה בנקאית':
      return <AccountBalanceIcon color="info" sx={{ verticalAlign: 'middle' }} titleAccess="העברה בנקאית" />;
    default:
      return <Chip label={type} size="small" />;
  }
};

const IncomeTable: React.FC<Props> = ({ data, onDelete }) => {
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [loadingPdfId, setLoadingPdfId] = useState<string | null>(null);
  const [snackbar, setSnackbar] = useState<{open: boolean, message: string, severity: 'error'|'success'}>({open: false, message: '', severity: 'success'});
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [search, setSearch] = useState('');
  const [selectedRow, setSelectedRow] = useState<string | null>(null);
  const [order, setOrder] = useState<Order>('asc');
  const [orderBy, setOrderBy] = useState<SortableField>('date');
  // Excel/CSV export
  const handleExportCSV = () => {
    const headers = ['מספר קבלה', 'תאריך', 'לקוח', 'סכום', 'מע"מ', 'אופן תשלום', 'הערות'];
    const rows = filteredData.map(row => [
      row.receiptNumber,
      row.date,
      row.customer,
      row.amount,
      row.vat,
      row.paymentType,
      row.notes || row.details || ''
    ]);
    let csv = '\uFEFF' + headers.join(',') + '\n';
    rows.forEach(r => {
      csv += r.map(val => `"${val ?? ''}"`).join(',') + '\n';
    });
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'הכנסות.csv');
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  // Sorting
  const handleRequestSort = (property: SortableField) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  function descendingComparator<T>(a: T, b: T, orderBy: keyof T) {
    if (b[orderBy] < a[orderBy]) return -1;
    if (b[orderBy] > a[orderBy]) return 1;
    return 0;
  }
  function getComparator<Key extends keyof any>(order: Order, orderBy: Key): (a: { [key in Key]: any }, b: { [key in Key]: any }) => number {
    return order === 'desc'
      ? (a, b) => descendingComparator(a, b, orderBy)
      : (a, b) => -descendingComparator(a, b, orderBy);
  }

  const handleDownloadPdf = useCallback(async (id: string) => {
    setLoadingPdfId(id);
    try {
      const res = await fetch(`/api/income/${id}/pdf`);
      if (!res.ok) throw new Error('PDF generation failed');
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `קבלה_${id}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      setSnackbar({open: true, message: 'הקובץ ירד בהצלחה', severity: 'success'});
    } catch {
      setSnackbar({open: true, message: 'שגיאה בהורדת קובץ PDF', severity: 'error'});
    } finally {
      setLoadingPdfId(null);
    }
  }, []);

  const handleDeleteClick = useCallback((id: string) => {
    setDeleteId(id);
  }, []);

  const handleChangePage = (_event: unknown, newPage: number) => {
    setPage(newPage);
  };
  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(event.target.value);
    setPage(0);
  };

  const filteredData = useMemo(() => {
    if (!search) return data;
    const s = search.trim().toLowerCase();
    return data.filter(row =>
      (row.receiptNumber?.toString().includes(s)) ||
      (row.date?.toLowerCase().includes(s)) ||
      (row.customer?.toLowerCase().includes(s)) ||
      (row.amount?.toLocaleString().includes(s)) ||
      (row.paymentType?.toLowerCase().includes(s)) ||
      (row.notes?.toLowerCase().includes(s)) || (row.details?.toLowerCase().includes(s))
    );
  }, [data, search]);

  const sortedData = useMemo(() => {
    return [...filteredData].sort(getComparator(order, orderBy));
  }, [filteredData, order, orderBy]);

  const pagedData = useMemo(() => {
    const start = page * rowsPerPage;
    return sortedData.slice(start, start + rowsPerPage);
  }, [sortedData, page, rowsPerPage]);

  // Summary row
  const totalAmount = useMemo(() => filteredData.reduce((sum, row) => sum + (row.amount || 0), 0), [filteredData]);
  const totalVat = useMemo(() => filteredData.reduce((sum, row) => sum + (row.vat || 0), 0), [filteredData]);

  return (
    <Paper sx={{ p: { xs: 1, md: 2 }, background: 'linear-gradient(135deg, #f8fafd 80%, #e3fcef 100%)', borderRadius: 4, boxShadow: 3, transition: 'box-shadow 0.3s', '&:hover': { boxShadow: 8 }, position: 'relative' }}>
      <Box display="flex" alignItems="center" gap={1} mb={2}>
        <ReceiptIcon color="primary" fontSize="large" aria-label="אייקון קבלה ראשי" />
        <Typography component="h2" variant="h6" color="primary" fontWeight={700} aria-label="כותרת רשימת הכנסות">
          רשימת הכנסות
        </Typography>
        <Box flex={1} />
        <Tooltip title="ייצוא לאקסל/CSV" arrow>
          <Button
            variant="outlined"
            color="success"
            startIcon={<FileDownloadIcon />}
            onClick={handleExportCSV}
            sx={{ fontWeight: 'bold', borderRadius: 2, px: 2, ml: 2 }}
            aria-label="ייצוא הכנסות לאקסל"
          >
            ייצוא לאקסל
          </Button>
        </Tooltip>
      </Box>
      <Divider sx={{ mb: 1 }} />
      <TextField
        label="חיפוש בהכנסות"
        variant="outlined"
        size="small"
        value={search}
        onChange={handleSearchChange}
        sx={{ mb: 2, width: { xs: '100%', sm: 300 } }}
        inputProps={{ 'aria-label': 'חיפוש בהכנסות' }}
      />
      <Table aria-label="טבלת הכנסות" dir="rtl" sx={{ borderCollapse: 'separate', borderSpacing: 0 }}>
        <caption style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)', whiteSpace: 'nowrap', padding: 0, margin: 0, border: 0 }}>
          טבלת הכנסות - רשימת כל ההכנסות של העסק
        </caption>
        <TableHead>
          <TableRow sx={{ background: '#e3f2fd' }}>
            <TableCell align="center" sx={{ borderRight: '1px solid #bbdefb' }}>
              <TableSortLabel
                active={orderBy === 'receiptNumber'}
                direction={orderBy === 'receiptNumber' ? order : 'asc'}
                onClick={() => handleRequestSort('receiptNumber')}
                aria-label="מיון לפי מספר קבלה"
              >
                <ReceiptIcon color="primary" aria-label="מספר קבלה" />
              </TableSortLabel>
            </TableCell>
            <TableCell align="center" sx={{ borderRight: '1px solid #bbdefb' }} aria-label="תאריך">
              <TableSortLabel
                active={orderBy === 'date'}
                direction={orderBy === 'date' ? order : 'asc'}
                onClick={() => handleRequestSort('date')}
                aria-label="מיון לפי תאריך"
              >
                תאריך
              </TableSortLabel>
            </TableCell>
            <TableCell align="center" sx={{ borderRight: '1px solid #bbdefb' }}>
              <TableSortLabel
                active={orderBy === 'customer'}
                direction={orderBy === 'customer' ? order : 'asc'}
                onClick={() => handleRequestSort('customer')}
                aria-label="מיון לפי לקוח"
              >
                <PersonIcon color="action" aria-label="לקוח" />
              </TableSortLabel>
            </TableCell>
            <TableCell align="center" sx={{ borderRight: '1px solid #bbdefb' }}>
              <TableSortLabel
                active={orderBy === 'amount'}
                direction={orderBy === 'amount' ? order : 'asc'}
                onClick={() => handleRequestSort('amount')}
                aria-label="מיון לפי סכום"
              >
                <AttachMoneyIcon color="success" aria-label="סכום" />
              </TableSortLabel>
            </TableCell>
            <TableCell align="center" sx={{ borderRight: '1px solid #bbdefb' }} aria-label={'מע"מ'}>
              <TableSortLabel
                active={orderBy === 'vat'}
                direction={orderBy === 'vat' ? order : 'asc'}
                onClick={() => handleRequestSort('vat')}
                aria-label="מיון לפי מע"מ"
              >
                {'מע"מ'}
              </TableSortLabel>
            </TableCell>
            <TableCell align="center" sx={{ borderRight: '1px solid #bbdefb' }} aria-label="אופן תשלום">
              <TableSortLabel
                active={orderBy === 'paymentType'}
                direction={orderBy === 'paymentType' ? order : 'asc'}
                onClick={() => handleRequestSort('paymentType')}
                aria-label="מיון לפי אופן תשלום"
              >
                אופן תשלום
              </TableSortLabel>
            </TableCell>
            <TableCell align="center" aria-label="פרטי תשלום">פרטי תשלום</TableCell>
            <TableCell align="center" aria-label="סטטוס">סטטוס</TableCell>
            <TableCell align="center" aria-label="מטבע">מטבע</TableCell>
            <TableCell align="center" aria-label="הערות">הערות</TableCell>
            <TableCell align="center" aria-label="PDF">PDF</TableCell>
            {onDelete && <TableCell align="center" aria-label="מחיקה">מחיקה</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {filteredData.length === 0 ? (
            <TableRow>
              <TableCell colSpan={onDelete ? 8 : 7} align="center" sx={{ py: 5, bgcolor: '#f5f5f5', color: 'text.secondary', fontSize: 18 }}>
                <Box display="flex" flexDirection="column" alignItems="center" gap={1}>
                  <ReceiptIcon color="disabled" sx={{ fontSize: 48 }} aria-label="אין הכנסות" />
                  <Typography variant="body1">לא נמצאו הכנסות להצגה</Typography>
                </Box>
              </TableCell>
            </TableRow>
          ) : (
            pagedData.map((row) => (
              <TableRow
                key={row._id}
                hover
                selected={selectedRow === row._id}
                onClick={() => setSelectedRow(row._id!)}
                sx={{
                  transition: 'background 0.2s',
                  '&:hover': { background: '#e3f2fd' },
                  borderBottom: '1.5px solid #e0e0e0',
                  cursor: 'pointer',
                  background: selectedRow === row._id ? '#fffde7' : undefined,
                }}
              >
                <TableCell align="center">{row.receiptNumber}</TableCell>
                <TableCell align="center">{row.date ? format(new Date(row.date), 'dd/MM/yyyy', { locale: he }) : ''}</TableCell>
                <TableCell align="center">{row.customer}</TableCell>
                <TableCell align="center">₪ {row.amount?.toLocaleString()}</TableCell>
                <TableCell align="center">₪ {row.vat?.toLocaleString()}</TableCell>
                <TableCell align="center">{paymentTypeIcon(row.paymentType || '')} {row.paymentType}</TableCell>
                <TableCell align="center">
                  {row.paymentType === 'credit' && row.paymentDetails ? (
                    <>
                      {row.paymentDetails.last4 && <span>כרטיס: ****{row.paymentDetails.last4} </span>}
                      {row.paymentDetails.installments && <span> | תשלומים: {row.paymentDetails.installments}</span>}
                    </>
                  ) : row.paymentType === 'check' && row.paymentDetails ? (
                    <>
                      {row.paymentDetails.checkNumber && <span>צ'ק: {row.paymentDetails.checkNumber} </span>}
                      {row.paymentDetails.bankNumber && <span>| בנק: {row.paymentDetails.bankNumber} </span>}
                      {row.paymentDetails.accountNumber && <span>| חשבון: {row.paymentDetails.accountNumber} </span>}
                      {row.paymentDetails.dueDate && <span>| פירעון: {typeof row.paymentDetails.dueDate === 'string' ? row.paymentDetails.dueDate : format(new Date(row.paymentDetails.dueDate), 'dd/MM/yyyy')}</span>}
                    </>
                  ) : row.paymentType === 'bank' && row.paymentDetails ? (
                    <>
                      {row.paymentDetails.reference && <span>אסמכתא: {row.paymentDetails.reference} </span>}
                      {row.paymentDetails.bankName && <span>| בנק: {row.paymentDetails.bankName} </span>}
                      {row.paymentDetails.accountNumber && <span>| חשבון: {row.paymentDetails.accountNumber} </span>}
                      {row.paymentDetails.amount && <span>| סכום: ₪{row.paymentDetails.amount}</span>}
                    </>
                  ) : row.paymentType === 'cash' && row.paymentDetails ? (
                    <span>סכום: ₪{row.paymentDetails.amount}</span>
                  ) : '-'}
                </TableCell>
                <TableCell align="center">
                  {row.status === 'draft' && <Chip label="טיוטה" color="warning" size="small" />}
                  {row.status === 'final' && <Chip label="סופי" color="success" size="small" />}
                  {row.status === 'cancelled' && <Chip label="מבוטל" color="error" size="small" />}
                  {!row.status && '-'}
                </TableCell>
                <TableCell align="center">{row.currency || 'ILS'}</TableCell>
                <TableCell align="center">{row.notes || row.details || '-'}</TableCell>
                <TableCell align="center">
                  <Tooltip title="הורד קובץ PDF" arrow>
                    <span>
                      <IconButton
                        color="primary"
                        onClick={() => handleDownloadPdf(row._id!)}
                        disabled={!!loadingPdfId || !row._id}
                        sx={{ transition: 'background 0.2s, transform 0.1s', '&:hover': { background: '#b2dfdb', transform: 'scale(1.1)' } }}
                        aria-label={`הורד קובץ PDF עבור קבלה מספר ${row.receiptNumber}`}
                      >
                        {loadingPdfId === row._id ? <CircularProgress size={24} aria-label="טוען PDF" /> : <PictureAsPdfIcon aria-label="PDF" />}
                      </IconButton>
                    </span>
                  </Tooltip>
                </TableCell>
                {onDelete && (
                  <TableCell align="center">
                    <Tooltip title={loadingPdfId ? "לא ניתן למחוק בזמן הורדה" : "מחק הכנסה"} arrow>
                      <span>
                        <IconButton
                          color="error"
                          onClick={() => handleDeleteClick(row._id!)}
                          disabled={!!loadingPdfId}
                          sx={{ transition: 'background 0.2s, transform 0.1s', '&:hover': { background: '#ffcdd2', transform: 'scale(1.1)' } }}
                          aria-label={`מחק הכנסה מספר ${row.receiptNumber}`}
                        >
                          <DeleteIcon aria-label="אייקון מחיקה" />
                        </IconButton>
                      </span>
                    </Tooltip>
                  </TableCell>
                )}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
      <TableFooter>
        <TableRow>
          <TableCell align="center" colSpan={3} sx={{ fontWeight: 'bold', bgcolor: '#f1f8e9' }}>סיכום</TableCell>
          <TableCell align="center" sx={{ fontWeight: 'bold', bgcolor: '#f1f8e9' }}>₪ {totalAmount.toLocaleString()}</TableCell>
          <TableCell align="center" sx={{ fontWeight: 'bold', bgcolor: '#f1f8e9' }}>₪ {totalVat.toLocaleString()}</TableCell>
          <TableCell colSpan={onDelete ? 3 : 2} sx={{ bgcolor: '#f1f8e9' }} />
        </TableRow>
      </TableFooter>
      <TablePagination
        component="div"
        count={filteredData.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        labelRowsPerPage="שורות לעמוד:"
        labelDisplayedRows={({ from, to, count }) => `${from}-${to} מתוך ${count !== -1 ? count : `יותר מ-${to}`}`}
        rowsPerPageOptions={[5, 10, 25, 50]}
        sx={{ direction: 'rtl' }}
      />
      <ConfirmDialog
        open={!!deleteId}
        title="אישור מחיקה"
        content="האם למחוק את ההכנסה? פעולה זו אינה הפיכה."
        onConfirm={() => {
          if (deleteId && onDelete) onDelete(deleteId);
          setDeleteId(null);
        }}
        onCancel={() => setDeleteId(null)}
        confirmText="מחק"
        cancelText="ביטול"
      />
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        sx={{ direction: 'rtl' }}
      >
        <Alert
          severity={snackbar.severity}
          sx={{ width: '100%', fontWeight: 'bold', fontSize: 16, letterSpacing: 0.5 }}
          variant="filled"
          aria-live="polite"
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
      {loadingPdfId && (
        <Box sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          bgcolor: 'rgba(255,255,255,0.5)',
          zIndex: 10,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }} aria-label="מסך טעינה">
          <CircularProgress size={60} color="primary" />
        </Box>
      )}
    </Paper>
  );
};

export default IncomeTable;
