import { httpClient } from '../httpClient.js';

export const authorService = {
    async getAuthors(params = {}) {
        const response = await httpClient.get('/authors', params);
        return response.content || [];
    },

    async getAuthorById(id) {
        return await httpClient.get(`/authors/${id}`);
    }
};