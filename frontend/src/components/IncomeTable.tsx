
import React, { useState } from 'react';
import { Table, TableHead, TableRow, TableCell, TableBody, Paper, IconButton, Tooltip, CircularProgress, Typography, Box, Divider } from '@mui/material';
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

const IncomeTable: React.FC<Props> = ({ data, onDelete }) => {
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [loadingPdfId, setLoadingPdfId] = useState<string | null>(null);

  const handleDownloadPdf = async (id: string) => {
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
    } catch {
      alert('שגיאה בהורדת קובץ PDF');
    } finally {
      setLoadingPdfId(null);
    }
  };

  return (
    <Paper sx={{ p: { xs: 1, md: 2 }, background: '#f8fafd', borderRadius: 4, boxShadow: 2 }}>
      <Box display="flex" alignItems="center" gap={1} mb={2}>
        <ReceiptIcon color="primary" fontSize="large" />
        <Typography variant="h6" color="primary" fontWeight={700}>רשימת הכנסות</Typography>
      </Box>
      <Divider sx={{ mb: 1 }} />
      <Table>
        <TableHead>
          <TableRow sx={{ background: '#e3f2fd' }}>
            <TableCell align="center"><ReceiptIcon color="primary" /></TableCell>
            <TableCell align="center">תאריך</TableCell>
            <TableCell align="center"><PersonIcon color="action" /></TableCell>
            <TableCell align="center"><AttachMoneyIcon color="success" /></TableCell>
            <TableCell align="center">מע׳מ</TableCell>
            <TableCell align="center">אופן תשלום</TableCell>
            <TableCell align="center">PDF</TableCell>
            {onDelete && <TableCell align="center">מחיקה</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row) => (
            <TableRow key={row._id} hover sx={{ transition: 'background 0.2s', '&:hover': { background: '#f1f8ff' } }}>
              <TableCell align="center">{row.receiptNumber}</TableCell>
              <TableCell align="center">{row.date}</TableCell>
              <TableCell align="center">{row.customer}</TableCell>
              <TableCell align="center">₪ {row.amount?.toLocaleString()}</TableCell>
              <TableCell align="center">₪ {row.vat?.toLocaleString()}</TableCell>
              <TableCell align="center">{row.paymentType}</TableCell>
              <TableCell align="center">
                <Tooltip title="הורד קובץ PDF">
                  <span>
                    <IconButton color="primary" onClick={() => handleDownloadPdf(row._id!)} disabled={loadingPdfId === row._id}>
                      {loadingPdfId === row._id ? <CircularProgress size={24} /> : <PictureAsPdfIcon />}
                    </IconButton>
                  </span>
                </Tooltip>
              </TableCell>
              {onDelete && (
                <TableCell align="center">
                  <Tooltip title="מחק הכנסה">
                    <IconButton color="error" onClick={() => setDeleteId(row._id!)}>
                      <DeleteIcon />
                    </IconButton>
                  </Tooltip>
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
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
    </Paper>
  );
};

export default IncomeTable;
