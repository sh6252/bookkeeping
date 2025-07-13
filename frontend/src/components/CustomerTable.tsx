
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
    <Paper sx={{ p: { xs: 1, md: 2 }, background: 'linear-gradient(135deg, #f8fafd 80%, #e3f2fd 100%)', borderRadius: 4, boxShadow: 3, transition: 'box-shadow 0.3s', '&:hover': { boxShadow: 8 } }}>
      <Box display="flex" alignItems="center" gap={1} mb={2}>
        <PersonIcon color="primary" fontSize="large" />
        <Typography variant="h6" color="primary" fontWeight={700} role="heading" aria-level={2}>
          רשימת לקוחות
        </Typography>
      </Box>
      <Divider sx={{ mb: 1 }} />
      <Table aria-label="טבלת לקוחות" dir="rtl" sx={{ borderCollapse: 'separate', borderSpacing: 0 }}>
        <TableHead>
          <TableRow sx={{ background: '#e3f2fd' }}>
            <TableCell align="center" sx={{ borderRight: '1px solid #bbdefb' }}><PersonIcon color="primary" /></TableCell>
            <TableCell align="center" sx={{ borderRight: '1px solid #bbdefb' }}><PhoneIcon color="action" /></TableCell>
            <TableCell align="center" sx={{ borderRight: '1px solid #bbdefb' }}><EmailIcon color="action" /></TableCell>
            <TableCell align="center" sx={{ borderRight: '1px solid #bbdefb' }}><HomeIcon color="action" /></TableCell>
            {onDelete && <TableCell align="center">מחיקה</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={onDelete ? 5 : 4} align="center" sx={{ py: 5, bgcolor: '#f5f5f5', color: 'text.secondary', fontSize: 18 }}>
                <Box display="flex" flexDirection="column" alignItems="center" gap={1}>
                  <PersonIcon color="disabled" sx={{ fontSize: 48 }} />
                  <Typography variant="body1">לא נמצאו לקוחות להצגה</Typography>
                </Box>
              </TableCell>
            </TableRow>
          ) : (
            data.map((row) => (
              <TableRow key={row._id} hover sx={{ transition: 'background 0.2s', '&:hover': { background: '#e3f2fd' }, borderBottom: '1.5px solid #e0e0e0' }}>
                <TableCell align="center">
                  <Avatar sx={{ bgcolor: '#1976d2', mx: 'auto', width: 36, height: 36, boxShadow: 2 }}>{row.name?.charAt(0)}</Avatar>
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
                    <Tooltip title="מחק לקוח" arrow>
                      <IconButton color="error" onClick={() => setDeleteId(row._id!)} sx={{ transition: 'background 0.2s, transform 0.1s', '&:hover': { background: '#ffcdd2', transform: 'scale(1.1)' } }} aria-label="מחק לקוח">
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
