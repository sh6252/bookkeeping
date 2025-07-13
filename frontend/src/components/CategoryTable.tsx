
import React, { useState } from 'react';
import { Table, TableHead, TableRow, TableCell, TableBody, Paper, IconButton, Tooltip, Typography, Box, Divider, Avatar, Fade } from '@mui/material';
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
    <Paper
      sx={{
        p: { xs: 1, md: 2 },
        bgcolor: 'background.paper',
        borderRadius: 4,
        boxShadow: 2,
        position: 'relative',
        overflow: 'hidden',
        direction: 'rtl',
        transition: 'box-shadow 0.3s',
        '&:hover': { boxShadow: 6, borderColor: 'secondary.light' },
      }}
      aria-label="טבלת קטגוריות"
    >
      {/* פס צבע דקורטיבי */}
      <Box sx={{ position: 'absolute', top: 0, right: 0, width: 7, height: '100%', bgcolor: 'secondary.light', opacity: 0.13, borderTopRightRadius: 16, borderBottomRightRadius: 16, transition: 'opacity 0.3s' }} />
      <Box display="flex" alignItems="center" gap={1} mb={2}>
        <CategoryIcon color="secondary" fontSize="large" aria-label="אייקון קטגוריות" />
        <Typography variant="h6" color="secondary" fontWeight={700} sx={{ letterSpacing: 1, userSelect: 'none' }}>
          רשימת קטגוריות
        </Typography>
      </Box>
      <Divider sx={{ mb: 1, borderColor: 'secondary.light', opacity: 0.4 }} />
      <Box sx={{ width: '100%', overflowX: 'auto' }}>
        <Table sx={{ minWidth: 400, bgcolor: 'inherit' }} aria-label="טבלת קטגוריות">
          <TableHead>
            <TableRow sx={{ background: 'linear-gradient(90deg, #fce4ec 0%, #f8fafd 100%)' }}>
              <TableCell align="center" sx={{ fontWeight: 'bold', fontSize: 16 }}><CategoryIcon color="secondary" sx={{ verticalAlign: 'middle' }} /></TableCell>
              {(onEdit || onDelete) && <TableCell align="center" sx={{ fontWeight: 'bold', fontSize: 16 }}>פעולות</TableCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            {data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={(onEdit || onDelete) ? 2 : 1} align="center" sx={{ py: 5, color: 'text.secondary', fontSize: 18, bgcolor: 'grey.50', fontWeight: 500 }}>
                  <Fade in timeout={600}>
                    <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" gap={2}>
                      <CategoryIcon color="disabled" sx={{ fontSize: 48, mb: 1 }} />
                      לא נמצאו קטגוריות להצגה.
                    </Box>
                  </Fade>
                </TableCell>
              </TableRow>
            ) : (
              data.map((row) => (
                <TableRow
                  key={row._id}
                  hover
                  tabIndex={0}
                  sx={{
                    transition: 'background 0.2s',
                    '&:hover': { background: 'rgba(252, 228, 236, 0.4)' },
                    borderBottom: '2px solid #fce4ec',
                  }}
                  aria-label={`קטגוריה ${row.name}`}
                >
                  <TableCell align="center">
                    <Avatar sx={{ bgcolor: 'secondary.main', mx: 'auto', width: 36, height: 36 }}>
                      <CategoryIcon />
                    </Avatar>
                    <Typography variant="subtitle2" fontWeight={700} sx={{ mt: 1 }}>{row.name}</Typography>
                  </TableCell>
                  {(onEdit || onDelete) && (
                    <TableCell align="center">
                      {onEdit && (
                        <Tooltip title="עריכת קטגוריה" arrow>
                          <IconButton
                            onClick={() => onEdit(row)}
                            size="small"
                            color="primary"
                            aria-label={`עריכת קטגוריה ${row.name}`}
                            sx={{ transition: 'transform 0.15s', '&:hover': { transform: 'scale(1.15)', bgcolor: 'primary.50' } }}
                          >
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                      )}
                      {onDelete && (
                        <Tooltip title="מחק קטגוריה" arrow>
                          <IconButton
                            onClick={() => setDeleteId(row._id!)}
                            size="small"
                            color="error"
                            aria-label={`מחק קטגוריה ${row.name}`}
                            sx={{ transition: 'transform 0.15s', '&:hover': { transform: 'scale(1.15)', bgcolor: 'error.50' } }}
                          >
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
      </Box>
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
