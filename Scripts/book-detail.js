import { BookBanner } from './Book-Detail/book-banner.js';
import { BookContent } from './Book-Detail/book-content.js';
import { BookRatingSection } from './Book-Detail/book-rating.js';
import { bookService } from './API/book-service.js';

document.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const bookId = urlParams.get('id');

    if (!bookId) {
        alert("Không tìm thấy ID sách!");
        return;
    }

    try {
        // 1. Fetch dữ liệu sách
        const bookData = await bookService.getBookById(bookId);
        
        // 2. Fetch reviews (nếu có API)
        const reviews = await bookService.getBookReviews(bookId);

        // 3. Chuẩn bị dữ liệu hiển thị
        const authorNames = bookData.authors ? bookData.authors.map(a => a.fullName).join(', ') : 'Unknown';
        
        // 4. Gọi AI phân tích (Optional)
        let aiData = null;
        try {
            aiData = await bookService.analyzeBookAI(bookData.name, authorNames);
        } catch (e) { console.warn("AI service unavailable"); }

        const mappedData = {
            id: bookData.id,
            title: bookData.name,
            author: authorNames,
            publishDate: bookData.releaseDate,
            img: bookData.thumbnailUrl,
            isFavorite: false, // Cần API check favorite sau này
            
            // Ưu tiên description từ AI nếu có
            description: (aiData && aiData.description) ? aiData.description : bookData.description,
            shortInfo: bookData.description ? bookData.description.substring(0, 150) + '...' : '',
            
            authorNote: (aiData && aiData.authorNote) ? aiData.authorNote : `Tác giả: ${authorNames}`,
            relatedInfo: (aiData && aiData.relatedInfo) ? aiData.relatedInfo : `Quốc gia: ${bookData.country}, Ngôn ngữ: ${bookData.language}`
        };

        // 5. Khởi tạo Modules
        new BookBanner(mappedData);
        new BookContent(mappedData);
        
        // Map review data từ DB sang Frontend format
        const mappedReviews = reviews.map(r => ({
            id: r.id,
            name: r.user ? r.user.fullName : "Người dùng ẩn danh",
            date: r.createdAt,
            score: r.stars,
            title: r.title,
            content: r.content
        }));
        
        new BookRatingSection(mappedReviews);

    } catch (error) {
        console.error("Lỗi tải chi tiết sách:", error);
        document.body.innerHTML = "<h1>Không tìm thấy sách hoặc lỗi server.</h1>";
    }
});