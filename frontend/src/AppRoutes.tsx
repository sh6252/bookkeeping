import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import CustomersPage from './pages/CustomersPage';
import ExpensesPage from './pages/ExpensesPage';
import IncomePage from './pages/IncomePage';
import ReportsPage from './pages/ReportsPage';
import Dashboard from './components/Dashboard';
import SuppliersPage from './pages/SuppliersPage';
import CategoriesPage from './pages/CategoriesPage';

const AppRoutes: React.FC = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/dashboard" replace />} />
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/customers" element={<CustomersPage />} />
    <Route path="/expenses" element={<ExpensesPage />} />
    <Route path="/income" element={<IncomePage />} />
    <Route path="/suppliers" element={<SuppliersPage />} />
    <Route path="/categories" element={<CategoriesPage />} />
    <Route path="/reports" element={<ReportsPage />} />
    {/* ניתן להוסיף כאן דפים נוספים בעתיד */}
    <Route path="*" element={<div style={{textAlign: 'center', marginTop: 40}}>404 - הדף לא נמצא</div>} />
  </Routes>
);

export default AppRoutes;
