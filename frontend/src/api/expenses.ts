// API calls for expenses
import axios from 'axios';
const API_URL = '/api/expenses';
export const getExpenses = () => axios.get(API_URL);
export const createExpense = (data: any) => axios.post(API_URL, data);
export const updateExpense = (id: string, data: any) => axios.put(`${API_URL}/${id}`, data);
export const deleteExpense = (id: string) => axios.delete(`${API_URL}/${id}`);
