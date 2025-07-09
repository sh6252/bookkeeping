
import React, { useState } from 'react';
import { Table, TableHead, TableRow, TableCell, TableBody, Paper, IconButton, Tooltip } from '@mui/material';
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
    <Paper>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>מס' אסמכתא</TableCell>
            <TableCell>תאריך</TableCell>
            <TableCell>ספק</TableCell>
            <TableCell>קטגוריה</TableCell>
            <TableCell>סכום</TableCell>
            <TableCell>מע"מ</TableCell>
            <TableCell>אופן תשלום</TableCell>
            {onDelete && <TableCell align="center">מחיקה</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row) => (
            <TableRow key={row._id}>
              <TableCell>{row.referenceNumber}</TableCell>
              <TableCell>{row.date}</TableCell>
              <TableCell>{row.supplier}</TableCell>
              <TableCell>{row.category}</TableCell>
              <TableCell>{row.amount}</TableCell>
              <TableCell>{row.vat}</TableCell>
              <TableCell>{row.paymentType}</TableCell>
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
