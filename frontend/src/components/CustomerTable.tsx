
import React, { useState } from 'react';
import { Table, TableHead, TableRow, TableCell, TableBody, Paper, IconButton, Tooltip, Typography, Box, Avatar, Divider } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import HomeIcon from '@mui/icons-material/Home';
import PhoneIcon from '@mui/icons-material/Phone';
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
    <Paper sx={{ p: { xs: 1, md: 2 }, background: '#f8fafd', borderRadius: 4, boxShadow: 2 }}>
      <Box display="flex" alignItems="center" gap={1} mb={2}>
        <PersonIcon color="primary" fontSize="large" />
        <Typography variant="h6" color="primary" fontWeight={700}>רשימת לקוחות</Typography>
      </Box>
      <Divider sx={{ mb: 1 }} />
      <Table>
        <TableHead>
          <TableRow sx={{ background: '#e3f2fd' }}>
            <TableCell align="center"><PersonIcon color="primary" /></TableCell>
            <TableCell align="center"><PhoneIcon color="action" /></TableCell>
            <TableCell align="center"><EmailIcon color="action" /></TableCell>
            <TableCell align="center"><HomeIcon color="action" /></TableCell>
            {onDelete && <TableCell align="center">מחיקה</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row) => (
            <TableRow key={row._id} hover sx={{ transition: 'background 0.2s', '&:hover': { background: '#f1f8ff' } }}>
              <TableCell align="center">
                <Avatar sx={{ bgcolor: '#1976d2', mx: 'auto', width: 36, height: 36 }}>{row.name?.charAt(0)}</Avatar>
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
