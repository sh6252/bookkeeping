
import React, { useState } from 'react';
import { Table, TableHead, TableRow, TableCell, TableBody, Paper, IconButton, Tooltip, Typography, Box, Divider } from '@mui/material';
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
    <Paper sx={{ p: { xs: 1, md: 2 }, background: '#fff3f6', borderRadius: 4, boxShadow: 2 }}>
      <Box display="flex" alignItems="center" gap={1} mb={2}>
        <ReceiptLongIcon color="error" fontSize="large" />
        <Typography variant="h6" color="error" fontWeight={700}>רשימת הוצאות</Typography>
      </Box>
      <Divider sx={{ mb: 1 }} />
      <Table>
        <TableHead>
          <TableRow sx={{ background: '#ffebee' }}>
            <TableCell align="center"><ReceiptLongIcon color="error" /></TableCell>
            <TableCell align="center">תאריך</TableCell>
            <TableCell align="center"><BusinessIcon color="action" /></TableCell>
            <TableCell align="center"><CategoryIcon color="secondary" /></TableCell>
            <TableCell align="center"><AttachMoneyIcon color="success" /></TableCell>
            <TableCell align="center">מע׳מ</TableCell>
            <TableCell align="center">אופן תשלום</TableCell>
            {onDelete && <TableCell align="center">מחיקה</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row) => (
            <TableRow key={row._id} hover sx={{ transition: 'background 0.2s', '&:hover': { background: '#ffe6ef' } }}>
              <TableCell align="center">{row.referenceNumber}</TableCell>
              <TableCell align="center">{row.date}</TableCell>
              <TableCell align="center">{row.supplier}</TableCell>
              <TableCell align="center">{row.category}</TableCell>
              <TableCell align="center">₪ {row.amount?.toLocaleString()}</TableCell>
              <TableCell align="center">₪ {row.vat?.toLocaleString()}</TableCell>
              <TableCell align="center">{row.paymentType}</TableCell>
              {onDelete && (
                <TableCell align="center">
                  <Tooltip title="מחק הוצאה">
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
