
import React, { useState } from 'react';
import { Table, TableHead, TableRow, TableCell, TableBody, Paper, IconButton, Tooltip, Typography, Box, Divider, Avatar } from '@mui/material';
import CategoryIcon from '@mui/icons-material/Category';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { Category } from '../types/category';
import ConfirmDialog from './ConfirmDialog';


interface Props {
  data: Category[];
  onEdit?: (category: Category) => void;
  onDelete?: (id: string) => void;
}

const CategoryTable: React.FC<Props> = ({ data, onEdit, onDelete }) => {
  const [deleteId, setDeleteId] = useState<string | null>(null);

  return (
    <Paper sx={{ p: { xs: 1, md: 2 }, background: '#f8fafd', borderRadius: 4, boxShadow: 2 }}>
      <Box display="flex" alignItems="center" gap={1} mb={2}>
        <CategoryIcon color="secondary" fontSize="large" />
        <Typography variant="h6" color="secondary" fontWeight={700}>רשימת קטגוריות</Typography>
      </Box>
      <Divider sx={{ mb: 1 }} />
      <Table>
        <TableHead>
          <TableRow sx={{ background: '#fce4ec' }}>
            <TableCell align="center"><CategoryIcon color="secondary" /></TableCell>
            {(onEdit || onDelete) && <TableCell align="center">פעולות</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row) => (
            <TableRow key={row._id} hover sx={{ transition: 'background 0.2s', '&:hover': { background: '#fff0f6' } }}>
              <TableCell align="center">
                <Avatar sx={{ bgcolor: '#f50057', mx: 'auto', width: 36, height: 36 }}>
                  <CategoryIcon />
                </Avatar>
                <Typography variant="subtitle2" fontWeight={700}>{row.name}</Typography>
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
        content="האם למחוק את הקטגוריה? פעולה זו אינה הפיכה."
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

export default CategoryTable;
