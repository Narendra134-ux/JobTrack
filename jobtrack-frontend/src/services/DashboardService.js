import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL
    || 'http://localhost:8080/api';

const api = axios.create({
    baseURL: `${API_URL}/dashboard`
});

api.interceptors.request.use((config) => {

    const token = sessionStorage.getItem('token');

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

const DashboardService = {

    getDashboardStats() {
        return api.get('');
    },

    getUpcomingInterviews() {
        return api.get('/interviews');
    }
};

export default DashboardService;