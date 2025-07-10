
import React, { useState } from 'react';
import { Table, TableHead, TableRow, TableCell, TableBody, Paper, IconButton, Tooltip, Typography, Box, Avatar, Divider } from '@mui/material';
import BusinessIcon from '@mui/icons-material/Business';
import EmailIcon from '@mui/icons-material/Email';
import HomeIcon from '@mui/icons-material/Home';
import PhoneIcon from '@mui/icons-material/Phone';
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
    <Paper sx={{ p: { xs: 1, md: 2 }, background: '#f8fafd', borderRadius: 4, boxShadow: 2 }}>
      <Box display="flex" alignItems="center" gap={1} mb={2}>
        <BusinessIcon color="secondary" fontSize="large" />
        <Typography variant="h6" color="secondary" fontWeight={700}>רשימת ספקים</Typography>
      </Box>
      <Divider sx={{ mb: 1 }} />
      <Table>
        <TableHead>
          <TableRow sx={{ background: '#ffebee' }}>
            <TableCell align="center"><BusinessIcon color="secondary" /></TableCell>
            <TableCell align="center"><PhoneIcon color="action" /></TableCell>
            <TableCell align="center"><EmailIcon color="action" /></TableCell>
            <TableCell align="center"><HomeIcon color="action" /></TableCell>
            {(onEdit || onDelete) && <TableCell align="center">פעולות</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row) => (
            <TableRow key={row._id} hover sx={{ transition: 'background 0.2s', '&:hover': { background: '#fff3f6' } }}>
              <TableCell align="center">
                <Avatar sx={{ bgcolor: '#f50057', mx: 'auto', width: 36, height: 36 }}>{row.name?.charAt(0)}</Avatar>
                <Typography variant="subtitle2" fontWeight={700}>{row.name}</Typography>
              </TableCell>
              <TableCell align="center">
                <Typography variant="body2">{row.phone || '-'}</Typography>
              </TableCell>
              <TableCell align="center">
                <Typography variant="body2">{row.email || '-'}</Typography>
              </TableCell>
              <TableCell align="center">
                <Typography variant="body2">{row.address || '-'}</Typography>
              </TableCell>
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
