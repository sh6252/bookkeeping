// API calls for reports
import axios from 'axios';
const API_URL = '/api/reports';
export const getReports = (params?: any) => axios.get(API_URL, { params });
