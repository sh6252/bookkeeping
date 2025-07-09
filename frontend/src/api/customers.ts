// API calls for customers
import axios from 'axios';
const API_URL = '/api/customers';
export const getCustomers = () => axios.get(API_URL);
export const createCustomer = (data: any) => axios.post(API_URL, data);
export const updateCustomer = (id: string, data: any) => axios.put(`${API_URL}/${id}`, data);
export const deleteCustomer = (id: string) => axios.delete(`${API_URL}/${id}`);
