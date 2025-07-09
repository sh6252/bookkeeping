// API endpoints base URLs and helpers

export const API_BASE = '/api';

export const ENDPOINTS = {
  income: `${API_BASE}/income`,
  expenses: `${API_BASE}/expenses`,
  customers: `${API_BASE}/customers`,
  reports: `${API_BASE}/reports`,
};

// Example: get full endpoint for a specific resource
export const getResourceUrl = (resource: keyof typeof ENDPOINTS, id?: string) =>
  id ? `${ENDPOINTS[resource]}/${id}` : ENDPOINTS[resource];
