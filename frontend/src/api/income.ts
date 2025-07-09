// API calls for income
import axios from 'axios';
const API_URL = '/api/income';
export const getIncomes = () => axios.get(API_URL);
export const createIncome = (data: any) => axios.post(API_URL, data);
export const updateIncome = (id: string, data: any) => axios.put(`${API_URL}/${id}`, data);
export const deleteIncome = (id: string) => axios.delete(`${API_URL}/${id}`);
