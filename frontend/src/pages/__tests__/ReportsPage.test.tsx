import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ReportsPage from '../ReportsPage';
import axios from 'axios';
// Mock child components to isolate ReportsPage logic
jest.mock('../../components/ReportSummary', () => () => <div data-testid="report-summary">ReportSummary</div>);
jest.mock('../../components/DashboardChart', () => () => <div data-testid="dashboard-chart">DashboardChart</div>);
jest.mock('../../components/UniversalLoader', () => () => <div data-testid="loader">Loader...</div>);


jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('ReportsPage', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Default mocks for summary and chart
    mockedAxios.get.mockImplementation((url) => {
      if (url === '/api/reports/summary') {
        return Promise.resolve({ data: { totalIncome: 1000, totalExpense: 500 } });
      }
      if (url === '/api/reports/chart') {
        return Promise.resolve({ data: { labels: ['ינואר'], incomeData: [1000], expenseData: [500], title: 'test' } });
      }
      if (url === '/api/reports/pdf') {
        // Simulate PDF blob (workaround for TS: use {} as Blob)
        return Promise.resolve({ data: {} as Blob });
      }
      return Promise.resolve({ data: {} });
    });
    // Mock window.URL.createObjectURL
    // @ts-ignore
    URL.createObjectURL = jest.fn(() => 'blob:http://localhost/fakepdf');
    // @ts-ignore
    document.body.appendChild = jest.fn();
    // @ts-ignore
    document.createElement = jest.fn(() => ({
      setAttribute: jest.fn(),
      click: jest.fn(),
      parentNode: { removeChild: jest.fn() },
      href: '',
    }));
  });

  it('renders loader while loading', async () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    render(<ReportsPage />, { container });
    expect(screen.getByTestId('loader')).toBeInTheDocument();
    await waitFor(() => expect(screen.queryByTestId('loader')).not.toBeInTheDocument());
  });

  it('renders summary and chart after loading', async () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    render(<ReportsPage />, { container });
    await waitFor(() => expect(screen.getByTestId('report-summary')).toBeInTheDocument());
    expect(screen.getByTestId('dashboard-chart')).toBeInTheDocument();
  });

  it('shows empty state if no chart data', async () => {
    mockedAxios.get.mockImplementation((url) => {
      if (url === '/api/reports/summary') {
        return Promise.resolve({ data: { totalIncome: 0, totalExpense: 0 } });
      }
      if (url === '/api/reports/chart') {
        return Promise.resolve({ data: { labels: [], incomeData: [], expenseData: [], title: '' } });
      }
      return Promise.resolve({ data: {} });
    });
    const container = document.createElement('div');
    document.body.appendChild(container);
    render(<ReportsPage />, { container });
    await waitFor(() => expect(screen.getByText('לא נמצאו נתונים להצגה בדוח זה.')).toBeInTheDocument());
  });

  it('shows snackbar on PDF export success', async () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    render(<ReportsPage />, { container });
    const exportBtn = screen.getByRole('button', { name: /ייצוא דוח PDF/i });
    expect(exportBtn).not.toBeDisabled();
    userEvent.click(exportBtn);
    await waitFor(() => expect(screen.getByText('הדוח ירד בהצלחה כ-PDF')).toBeInTheDocument());
  });

  it('shows snackbar on PDF export error', async () => {
    mockedAxios.get.mockImplementation((url) => {
      if (url === '/api/reports/pdf') {
        return Promise.reject(new Error('PDF error'));
      }
      if (url === '/api/reports/summary') {
        return Promise.resolve({ data: { totalIncome: 1000, totalExpense: 500 } });
      }
      if (url === '/api/reports/chart') {
        return Promise.resolve({ data: { labels: ['ינואר'], incomeData: [1000], expenseData: [500], title: 'test' } });
      }
      return Promise.resolve({ data: {} });
    });
    const container = document.createElement('div');
    document.body.appendChild(container);
    render(<ReportsPage />, { container });
    const exportBtn = screen.getByRole('button', { name: /ייצוא דוח PDF/i });
    userEvent.click(exportBtn);
    await waitFor(() => expect(screen.getByText('שגיאה ביצירת PDF')).toBeInTheDocument());
  });

  it('renders accessible heading', async () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    render(<ReportsPage />, { container });
    expect(screen.getByRole('heading', { name: /דוחות/ })).toBeInTheDocument();
  });
});
