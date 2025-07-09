
import React, { useState } from 'react';
import { Table, TableHead, TableRow, TableCell, TableBody, Paper, IconButton, Tooltip } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { Income } from '../types/income';
import ConfirmDialog from './ConfirmDialog';


interface Props {
  data: Income[];
  onDelete?: (id: string) => void;
}

const IncomeTable: React.FC<Props> = ({ data, onDelete }) => {
  const [deleteId, setDeleteId] = useState<string | null>(null);

  return (
    <Paper>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>מס' קבלה</TableCell>
            <TableCell>תאריך</TableCell>
            <TableCell>לקוח</TableCell>
            <TableCell>סכום</TableCell>
            <TableCell>מע"מ</TableCell>
            <TableCell>אופן תשלום</TableCell>
            {onDelete && <TableCell align="center">מחיקה</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row) => (
            <TableRow key={row._id}>
              <TableCell>{row.receiptNumber}</TableCell>
              <TableCell>{row.date}</TableCell>
              <TableCell>{row.customer}</TableCell>
              <TableCell>{row.amount}</TableCell>
              <TableCell>{row.vat}</TableCell>
              <TableCell>{row.paymentType}</TableCell>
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
