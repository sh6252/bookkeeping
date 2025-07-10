import React from 'react';
import { Paper, Typography, List, ListItem, ListItemText, Avatar, Box } from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';

interface TopCustomersProps {
  customers: { name: string; total: number; count: number }[];
}

const TopCustomers: React.FC<TopCustomersProps> = ({ customers }) => (
  <Paper sx={{ p: 3, minHeight: 200, background: '#f8fafd', boxShadow: 2 }}>
    <Box display="flex" alignItems="center" mb={2}>
      <EmojiEventsIcon color="warning" sx={{ mr: 1 }} />
      <Typography variant="h6" fontWeight={700} color="primary">לקוחות מובילים</Typography>
    </Box>
    <List>
      {customers.length === 0 && <ListItem><ListItemText primary="אין נתונים" /></ListItem>}
      {customers.map((c, i) => (
        <ListItem key={c.name}>
          <Avatar sx={{ bgcolor: '#1976d2', mr: 2 }}>{i + 1}</Avatar>
          <ListItemText
            primary={c.name}
            secondary={`סה"כ: ₪${c.total.toLocaleString()} | עסקאות: ${c.count}`}
          />
        </ListItem>
      ))}
    </List>
  </Paper>
);

export default TopCustomers;
