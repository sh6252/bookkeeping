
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
    <Paper sx={{ p: { xs: 1, md: 2 }, background: 'linear-gradient(135deg, #f8fafd 80%, #fce4ec 100%)', borderRadius: 4, boxShadow: 3, transition: 'box-shadow 0.3s', '&:hover': { boxShadow: 8 } }}>
      <Box display="flex" alignItems="center" gap={1} mb={2}>
        <BusinessIcon color="secondary" fontSize="large" />
        <Typography variant="h6" color="secondary" fontWeight={700} role="heading" aria-level={2}>
          רשימת ספקים
        </Typography>
      </Box>
      <Divider sx={{ mb: 1 }} />
      <Table aria-label="טבלת ספקים" dir="rtl" sx={{ borderCollapse: 'separate', borderSpacing: 0 }}>
        <TableHead>
          <TableRow sx={{ background: '#ffebee' }}>
            <TableCell align="center" sx={{ borderRight: '1px solid #ffcdd2' }}><BusinessIcon color="secondary" /></TableCell>
            <TableCell align="center" sx={{ borderRight: '1px solid #ffcdd2' }}><PhoneIcon color="action" /></TableCell>
            <TableCell align="center" sx={{ borderRight: '1px solid #ffcdd2' }}><EmailIcon color="action" /></TableCell>
            <TableCell align="center" sx={{ borderRight: '1px solid #ffcdd2' }}><HomeIcon color="action" /></TableCell>
            {(onEdit || onDelete) && <TableCell align="center">פעולות</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.length === 0 ? (
            <TableRow>
              <TableCell colSpan={onEdit || onDelete ? 5 : 4} align="center" sx={{ py: 5, bgcolor: '#f5f5f5', color: 'text.secondary', fontSize: 18 }}>
                <Box display="flex" flexDirection="column" alignItems="center" gap={1}>
                  <BusinessIcon color="disabled" sx={{ fontSize: 48 }} />
                  <Typography variant="body1">לא נמצאו ספקים להצגה</Typography>
                </Box>
              </TableCell>
            </TableRow>
          ) : (
            data.map((row) => (
              <TableRow key={row._id} hover sx={{ transition: 'background 0.2s', '&:hover': { background: '#fce4ec' }, borderBottom: '1.5px solid #e0e0e0' }}>
                <TableCell align="center">
                  <Avatar sx={{ bgcolor: '#f50057', mx: 'auto', width: 36, height: 36, boxShadow: 2 }}>{row.name?.charAt(0)}</Avatar>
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
                      <Tooltip title="ערוך ספק" arrow>
                        <IconButton onClick={() => onEdit(row)} size="small" color="primary" sx={{ transition: 'background 0.2s, transform 0.1s', '&:hover': { background: '#e1bee7', transform: 'scale(1.1)' } }} aria-label="ערוך ספק">
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                    )}
                    {onDelete && (
                      <Tooltip title="מחק ספק" arrow>
                        <IconButton onClick={() => setDeleteId(row._id!)} size="small" color="error" sx={{ transition: 'background 0.2s, transform 0.1s', '&:hover': { background: '#ffcdd2', transform: 'scale(1.1)' } }} aria-label="מחק ספק">
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    )}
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
