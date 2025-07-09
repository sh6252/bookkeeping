
import React, { useState } from 'react';
import { Table, TableHead, TableRow, TableCell, TableBody, Paper, IconButton, Tooltip } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import { Customer } from '../types/customer';
import ConfirmDialog from './ConfirmDialog';


interface Props {
  data: Customer[];
  onDelete?: (id: string) => void;
}

const CustomerTable: React.FC<Props> = ({ data, onDelete }) => {
  const [deleteId, setDeleteId] = useState<string | null>(null);

  return (
    <Paper>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>שם לקוח</TableCell>
            <TableCell>טלפון</TableCell>
            <TableCell>אימייל</TableCell>
            <TableCell>כתובת</TableCell>
            {onDelete && <TableCell align="center">מחיקה</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row) => (
            <TableRow key={row._id}>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.phone}</TableCell>
              <TableCell>{row.email}</TableCell>
              <TableCell>{row.address}</TableCell>
              {onDelete && (
                <TableCell align="center">
                  <Tooltip title="מחק לקוח">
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
        content="האם למחוק את הלקוח? פעולה זו אינה הפיכה."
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

export default CustomerTable;
