
import React, { useState } from 'react';
import { Table, TableHead, TableRow, TableCell, TableBody, Paper, IconButton, Tooltip, Typography, Box, Divider, Fade } from '@mui/material';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import BusinessIcon from '@mui/icons-material/Business';
import CategoryIcon from '@mui/icons-material/Category';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import DeleteIcon from '@mui/icons-material/Delete';
import { Expense } from '../types/expense';
import ConfirmDialog from './ConfirmDialog';


interface Props {
  data: Expense[];
  onDelete?: (id: string) => void;
}

const ExpenseTable: React.FC<Props> = ({ data, onDelete }) => {
  const [deleteId, setDeleteId] = useState<string | null>(null);

  return (
    <Paper
      sx={{
        p: { xs: 1, md: 2 },
        bgcolor: 'background.paper',
        borderRadius: 4,
        boxShadow: 2,
        position: 'relative',
        overflow: 'hidden',
        direction: 'rtl',
        transition: 'box-shadow 0.3s',
        '&:hover': { boxShadow: 6, borderColor: 'error.light' },
      }}
      aria-label="טבלת הוצאות"
    >
      {/* פס צבע דקורטיבי */}
      <Box sx={{ position: 'absolute', top: 0, right: 0, width: 7, height: '100%', bgcolor: 'error.light', opacity: 0.13, borderTopRightRadius: 16, borderBottomRightRadius: 16, transition: 'opacity 0.3s' }} />
      <Box display="flex" alignItems="center" gap={1} mb={2}>
        <ReceiptLongIcon color="error" fontSize="large" aria-label="אייקון הוצאות" />
        <Typography variant="h6" color="error" fontWeight={700} sx={{ letterSpacing: 1, userSelect: 'none' }}>
          רשימת הוצאות
        </Typography>
      </Box>
      <Divider sx={{ mb: 1, borderColor: 'error.light', opacity: 0.4 }} />
      <Box sx={{ width: '100%', overflowX: 'auto' }}>
        <Table sx={{ minWidth: 650, bgcolor: 'inherit' }} aria-label="טבלת הוצאות">
          <TableHead>
            <TableRow sx={{ background: 'linear-gradient(90deg, #ffebee 0%, #fff3f6 100%)' }}>
              <TableCell align="center" sx={{ fontWeight: 'bold', fontSize: 16 }}><ReceiptLongIcon color="error" sx={{ verticalAlign: 'middle' }} /></TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', fontSize: 16 }}>תאריך</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', fontSize: 16 }}><BusinessIcon color="action" sx={{ verticalAlign: 'middle' }} /></TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', fontSize: 16 }}><CategoryIcon color="secondary" sx={{ verticalAlign: 'middle' }} /></TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', fontSize: 16 }}><AttachMoneyIcon color="success" sx={{ verticalAlign: 'middle' }} /></TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', fontSize: 16 }}>מע׳מ</TableCell>
              <TableCell align="center" sx={{ fontWeight: 'bold', fontSize: 16 }}>אופן תשלום</TableCell>
              {onDelete && <TableCell align="center" sx={{ fontWeight: 'bold', fontSize: 16 }}>מחיקה</TableCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            {data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={onDelete ? 8 : 7} align="center" sx={{ py: 5, color: 'text.secondary', fontSize: 18, bgcolor: 'grey.50', fontWeight: 500 }}>
                  <Fade in timeout={600}>
                    <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" gap={2}>
                      <ReceiptLongIcon color="disabled" sx={{ fontSize: 48, mb: 1 }} />
                      לא נמצאו הוצאות להצגה.
                    </Box>
                  </Fade>
                </TableCell>
              </TableRow>
            ) : (
              data.map((row) => (
                <TableRow
                  key={row._id}
                  hover
                  tabIndex={0}
                  sx={{
                    transition: 'background 0.2s',
                    '&:hover': { background: 'rgba(255, 224, 229, 0.4)' },
                    borderBottom: '2px solid #ffe6ef',
                  }}
                  aria-label={`הוצאה מספר ${row.referenceNumber}`}
                >
                  <TableCell align="center">{row.referenceNumber}</TableCell>
                  <TableCell align="center">{row.date}</TableCell>
                  <TableCell align="center">{row.supplier}</TableCell>
                  <TableCell align="center">{row.category}</TableCell>
                  <TableCell align="center" sx={{ fontWeight: 700, color: 'error.main' }}>₪ {row.amount?.toLocaleString()}</TableCell>
                  <TableCell align="center">₪ {row.vat?.toLocaleString()}</TableCell>
                  <TableCell align="center">{row.paymentType}</TableCell>
                  {onDelete && (
                    <TableCell align="center">
                      <Tooltip title="מחק הוצאה" arrow>
                        <IconButton
                          color="error"
                          onClick={() => setDeleteId(row._id!)}
                          aria-label={`מחק הוצאה מספר ${row.referenceNumber}`}
                          sx={{ transition: 'transform 0.15s', '&:hover': { transform: 'scale(1.15)', bgcolor: 'error.50' } }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Box>
      <ConfirmDialog
        open={!!deleteId}
        title="אישור מחיקה"
        content="האם למחוק את ההוצאה? פעולה זו אינה הפיכה."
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

export default ExpenseTable;
