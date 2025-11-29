import { HeroSlider } from './Explore-Page/hero-banner.js';
import { TrendingSection } from './Explore-Page/top-trending.js';
import { NewBooksSection } from './Explore-Page/new-books.js';
import { bookService } from './API/book-service.js';

// Banner tĩnh (Giữ nguyên hoặc gọi API banner riêng nếu có)
const STATIC_BANNERS = [
    { id: 1, name: "Dune", description: "Hành trình của Paul Atreides...", img: "./Images/Book-Covers/b1.png", link: "./Details/book.html?id=1" },
    { id: 2, name: "Nhà Giả Kim", description: "Hành trình đi tìm kho báu...", img: "./Images/Book-Covers/b2.png", link: "./Details/book.html?id=2" }
];

document.addEventListener('DOMContentLoaded', async () => {
    // 1. Banner
    new HeroSlider(STATIC_BANNERS);

    try {
        // 2. Gọi API song song (Trending & New Books)
        const [trendingBooks, newBooks] = await Promise.all([
            // Sort by viewCount desc
            bookService.getBooks({ page: 0, size: 6, sort: 'viewCount', direction: 'desc' }),
            // Sort by id desc (newest)
            bookService.getBooks({ page: 0, size: 6, sort: 'id', direction: 'desc' })
        ]);

        // Hàm map data từ API (DB) sang format Frontend cần
        const mapBookData = (book) => ({
            id: book.id,
            title: book.name, // DB là name, Frontend là title
            author: book.authors && book.authors.length > 0 ? book.authors[0].fullName : "Unknown",
            img: book.thumbnailUrl || './Images/Book-Covers/default.png',
            rating: book.averageRating || 0,
            reviewCount: book.totalReviews || 0,
            description: book.description || '',
            link: `./Details/book.html?id=${book.id}`
        });

        if (trendingBooks.length) {
            new TrendingSection(trendingBooks.map(mapBookData));
        }

        if (newBooks.length) {
            new NewBooksSection(newBooks.map(mapBookData));
        }

    } catch (error) {
        console.error("Lỗi tải trang Explore:", error);
    }
});