import React from 'react';
import { Box, CircularProgress, Typography } from '@mui/material';

const UniversalLoader: React.FC<{ text?: string }> = ({ text }) => (
  <Box
    display="flex"
    flexDirection="column"
    alignItems="center"
    justifyContent="center"
    minHeight="200px"
    width="100%"
    sx={{ py: 4 }}
  >
    <CircularProgress size={60} thickness={5} color="primary" />
    {text && (
      <Typography variant="h6" color="text.secondary" sx={{ mt: 2 }}>
        {text}
      </Typography>
    )}
  </Box>
);

export default UniversalLoader;
