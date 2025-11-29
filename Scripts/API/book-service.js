import { httpClient } from '../httpClient.js';

export const bookService = {
    // Lấy danh sách sách (có phân trang, search, sort)
    async getBooks(params = {}) {
        const response = await httpClient.get('/books', params);
        // Spring Boot trả về Page object: { content: [...], totalPages: ... }
        return response.content || [];
    },

    // Lấy chi tiết sách
    async getBookById(id) {
        return await httpClient.get(`/books/${id}`);
    },

    // Lấy Reviews
    async getBookReviews(id) {
        const response = await httpClient.get(`/books/${id}/reviews`);
        return response.content || [];
    },

    // AI Phân tích
    async analyzeBookAI(bookTitle, authorName) {
        return await httpClient.post('/books/ai/analyze', { bookTitle, authorName });
    }
};