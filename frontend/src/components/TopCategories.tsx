import React from 'react';
import { Paper, Typography, List, ListItem, ListItemText, Avatar, Box } from '@mui/material';
import CategoryIcon from '@mui/icons-material/Category';

interface TopCategoriesProps {
  categories: { name: string; total: number; count: number }[];
}

const TopCategories: React.FC<TopCategoriesProps> = ({ categories }) => (
  <Paper sx={{ p: 3, minHeight: 200, background: '#f8fafd', boxShadow: 2 }}>
    <Box display="flex" alignItems="center" mb={2}>
      <CategoryIcon color="secondary" sx={{ mr: 1 }} />
      <Typography variant="h6" fontWeight={700} color="secondary">קטגוריות הוצאה מובילות</Typography>
    </Box>
    <List>
      {categories.length === 0 && <ListItem><ListItemText primary="אין נתונים" /></ListItem>}
      {categories.map((c, i) => (
        <ListItem key={c.name}>
          <Avatar sx={{ bgcolor: '#f50057', mr: 2 }}>{i + 1}</Avatar>
          <ListItemText
            primary={c.name}
            secondary={`סה"כ: ₪${c.total.toLocaleString()} | עסקאות: ${c.count}`}
          />
        </ListItem>
      ))}
    </List>
  </Paper>
);

export default TopCategories;
