import React from 'react';
import { Paper, Typography, Box } from '@mui/material';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

export interface DashboardChartProps {
  labels: string[];
  incomeData: number[];
  expenseData: number[];
  title?: string;
  height?: number;
}

const DashboardChart: React.FC<DashboardChartProps> = ({ labels, incomeData, expenseData, title = 'הכנסות מול הוצאות (חודשי)', height = 300 }) => {
  const data = {
    labels,
    datasets: [
      {
        label: 'הכנסות',
        data: incomeData,
        backgroundColor: '#1976d2',
      },
      {
        label: 'הוצאות',
        data: expenseData,
        backgroundColor: '#f50057',
      },
    ],
  };
  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          font: { family: 'Heebo, Arial', size: 16 },
          color: '#333',
          padding: 20,
          rtl: true,
        },
      },
      tooltip: {
        rtl: true,
        callbacks: {
          label: (context: any) => `${context.dataset.label}: ₪${context.parsed.y.toLocaleString()}`,
        },
        backgroundColor: '#fff',
        titleColor: '#1976d2',
        bodyColor: '#333',
        borderColor: '#1976d2',
        borderWidth: 1,
      },
      title: {
        display: false,
      },
    },
    maintainAspectRatio: false,
    layout: {
      padding: { top: 20, bottom: 20, left: 10, right: 10 },
    },
    scales: {
      x: {
        grid: { color: '#e0e0e0' },
        ticks: { font: { family: 'Heebo, Arial', size: 14 }, color: '#333', rtl: true },
      },
      y: {
        grid: { color: '#e0e0e0' },
        ticks: { font: { family: 'Heebo, Arial', size: 14 }, color: '#333', rtl: true },
      },
    },
  };
  return (
    <Paper sx={{ p: 3, mt: 2, background: '#f8fafd', boxShadow: 2 }}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2', letterSpacing: 1 }}>{title}</Typography>
      <Box sx={{ height, direction: 'rtl' }}>
        <Bar data={data} options={options} />
      </Box>
    </Paper>
  );
};

export default DashboardChart;
