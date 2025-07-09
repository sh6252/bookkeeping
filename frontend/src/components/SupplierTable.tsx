
import React, { useState } from 'react';
import { Table, TableHead, TableRow, TableCell, TableBody, Paper, IconButton, Tooltip } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { Supplier } from '../types/supplier';
import ConfirmDialog from './ConfirmDialog';


interface Props {
  data: Supplier[];
  onEdit?: (supplier: Supplier) => void;
  onDelete?: (id: string) => void;
}

const SupplierTable: React.FC<Props> = ({ data, onEdit, onDelete }) => {
  const [deleteId, setDeleteId] = useState<string | null>(null);

  return (
    <Paper>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>שם ספק</TableCell>
            <TableCell>טלפון</TableCell>
            <TableCell>אימייל</TableCell>
            <TableCell>כתובת</TableCell>
            {(onEdit || onDelete) && <TableCell align="center">פעולות</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row) => (
            <TableRow key={row._id}>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.phone}</TableCell>
              <TableCell>{row.email}</TableCell>
              <TableCell>{row.address}</TableCell>
              {(onEdit || onDelete) && (
                <TableCell align="center">
                  {onEdit && (
                    <Tooltip title="עריכה">
                      <IconButton onClick={() => onEdit(row)} size="small" color="primary"><EditIcon /></IconButton>
                    </Tooltip>
                  )}
                  {onDelete && (
                    <Tooltip title="מחיקה">
                      <IconButton onClick={() => setDeleteId(row._id!)} size="small" color="error"><DeleteIcon /></IconButton>
                    </Tooltip>
                  )}
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <ConfirmDialog
        open={!!deleteId}
        title="אישור מחיקה"
        content="האם למחוק את הספק? פעולה זו אינה הפיכה."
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

export default SupplierTable;
