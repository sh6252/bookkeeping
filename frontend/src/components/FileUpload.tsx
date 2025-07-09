
import React, { useRef, useState } from 'react';
import { Button, Box, Typography, Paper } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  label?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, label }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileName(e.target.files[0].name);
      onFileSelect(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFileName(e.dataTransfer.files[0].name);
      onFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(true);
  };
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
  };

  return (
    <Box sx={{ my: 2 }}>
      <Typography variant="subtitle1" gutterBottom>{label || 'העלאת קובץ'}</Typography>
      <input
        type="file"
        ref={inputRef}
        style={{ display: 'none' }}
        onChange={handleFileChange}
      />
      <Paper
        variant="outlined"
        sx={{
          p: 2,
          border: dragActive ? '2px solid #1976d2' : '2px dashed #bdbdbd',
          background: dragActive ? '#e3f2fd' : '#fafafa',
          textAlign: 'center',
          cursor: 'pointer',
          transition: 'border 0.2s, background 0.2s',
        }}
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        <CloudUploadIcon color={dragActive ? 'primary' : 'action'} sx={{ fontSize: 40, mb: 1 }} />
        <Typography variant="body2" color="text.secondary">
          גרור קובץ לכאן או לחץ לבחירה
        </Typography>
        {fileName && (
          <Typography variant="body2" color="primary" sx={{ mt: 1 }}>
            קובץ נבחר: {fileName}
          </Typography>
        )}
      </Paper>
    </Box>
  );
};

export default FileUpload;
