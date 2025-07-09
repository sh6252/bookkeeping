import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material';

interface ConfirmDialogProps {
  open: boolean;
  title?: string;
  content?: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
}

const ConfirmDialog: React.FC<ConfirmDialogProps> = ({
  open,
  title = 'אישור פעולה',
  content = 'האם אתה בטוח שברצונך להמשיך?',
  onConfirm,
  onCancel,
  confirmText = 'אישור',
  cancelText = 'ביטול',
}) => (
  <Dialog open={open} onClose={onCancel} maxWidth="xs" fullWidth>
    <DialogTitle>{title}</DialogTitle>
    <DialogContent>
      <Typography>{content}</Typography>
    </DialogContent>
    <DialogActions>
      <Button onClick={onCancel} color="inherit">{cancelText}</Button>
      <Button onClick={onConfirm} color="error" variant="contained">{confirmText}</Button>
    </DialogActions>
  </Dialog>
);

export default ConfirmDialog;
