import { httpClient } from '../httpClient.js';

export const authService = {
    async login(username, password) {
        const response = await httpClient.post('/auth/login', { username, password });
        // Lưu token và thông tin user
        if (response.token) {
            localStorage.setItem('accessToken', response.token);
            localStorage.setItem('userLogin', JSON.stringify({
                username: response.username,
                email: response.email,
                roles: response.roles
            }));
            localStorage.setItem('isLoggedIn', 'true');
        }
        return response;
    },

    async register(userData) {
        // userData: { firstName, lastName, username, email, password }
        return await httpClient.post('/auth/register', userData);
    },

    logout() {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('userLogin');
        localStorage.removeItem('isLoggedIn');
        window.location.href = '/Login.html';
    }
};