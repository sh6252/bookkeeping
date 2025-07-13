
import React, { useRef, useState } from 'react';
import { Box, Typography, Paper, Fade, IconButton } from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';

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
    <Box sx={{ my: 2, width: '100%' }}>
      <Typography
        variant="subtitle1"
        gutterBottom
        sx={{ fontWeight: 700, color: 'primary.dark', letterSpacing: 0.5, mb: 1 }}
        id="file-upload-label"
      >
        {label || 'העלאת קובץ'}
      </Typography>
      <input
        type="file"
        ref={inputRef}
        style={{ display: 'none' }}
        onChange={handleFileChange}
        aria-label="בחר קובץ להעלאה"
        tabIndex={-1}
      />
      <Paper
        variant="outlined"
        role="button"
        aria-labelledby="file-upload-label"
        aria-describedby="file-upload-desc"
        tabIndex={0}
        sx={{
          p: { xs: 2, sm: 3 },
          border: dragActive ? '2.5px solid #1976d2' : '2.5px dashed #bdbdbd',
          background: dragActive ? 'linear-gradient(90deg, #e3f2fd 0%, #fafafa 100%)' : '#fafafa',
          textAlign: 'center',
          cursor: 'pointer',
          borderRadius: 4,
          boxShadow: dragActive ? 4 : 1,
          outline: dragActive ? '2px solid #1976d2' : 'none',
          transition: 'border 0.2s, background 0.2s, box-shadow 0.2s',
          minHeight: 120,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 1,
        }}
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onKeyDown={e => {
          if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click();
        }}
      >
        <CloudUploadIcon
          color={dragActive ? 'primary' : 'action'}
          sx={{ fontSize: 48, mb: 1, transition: 'color 0.2s' }}
          aria-hidden="true"
        />
        <Typography
          id="file-upload-desc"
          variant="body2"
          color="text.secondary"
          sx={{ fontWeight: 500 }}
        >
          גרור קובץ לכאן או לחץ לבחירה
        </Typography>
        {fileName && (
          <Fade in timeout={400}>
            <Box display="flex" alignItems="center" gap={1} mt={2}>
              <InsertDriveFileIcon color="primary" sx={{ fontSize: 28 }} />
              <Typography variant="body2" color="primary" sx={{ fontWeight: 700 }}>
                קובץ נבחר: {fileName}
              </Typography>
              <IconButton
                aria-label="הסר קובץ"
                size="small"
                color="error"
                sx={{ ml: 1 }}
                onClick={e => {
                  e.stopPropagation();
                  setFileName(null);
                  if (inputRef.current) inputRef.current.value = '';
                }}
              >
                ×
              </IconButton>
            </Box>
          </Fade>
        )}
      </Paper>
    </Box>
  );
};

export default FileUpload;
