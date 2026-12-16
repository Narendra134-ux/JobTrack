import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL
    || 'http://localhost:8080/api';

const AuthService = {

    async login(email, password) {

        const response = await axios.post(
            `${API_URL}/auth/login`,
            { email, password }
        );

        if (response.data.token) {

            sessionStorage.setItem(
                'token',
                response.data.token
            );

        } else {

            throw new Error('Token not received');
        }

        return response.data;
    },

    register(user) {

        return axios.post(
            `${API_URL}/auth/register`,
            user
        );
    },

    logout() {

        sessionStorage.removeItem('token');
    },

    getToken() {

        return sessionStorage.getItem('token');
    },

    isLoggedIn() {

        return !!sessionStorage.getItem('token');
    }
};

export default AuthService;