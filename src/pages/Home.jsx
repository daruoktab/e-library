import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/home.css";
// import apiClient from "../utils/api.js";

const mockBooks = [
  { id: 1, title: 'The Lord of the Rings', author: 'J.R.R. Tolkien', category: 'Fantasy', stock: 10, cover: 'https://via.placeholder.com/150x200?text=Book+Cover' },
  { id: 2, title: 'Pride and Prejudice', author: 'Jane Austen', category: 'Romance', stock: 5, cover: 'https://via.placeholder.com/150x200?text=Book+Cover' },
  { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee', category: 'Classic', stock: 8, cover: 'https://via.placeholder.com/150x200?text=Book+Cover' },
  { id: 4, title: '1984', author: 'George Orwell', category: 'Classic', stock: 12, cover: 'https://via.placeholder.com/150x200?text=Book+Cover' },
  { id: 5, title: 'The Hobbit', author: 'J.R.R. Tolkien', category: 'Fantasy', stock: 7, cover: 'https://via.placeholder.com/150x200?text=Book+Cover' },
];

export default function Home() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [keyword, setKeyword] = useState("");
  const [category, setCategory] = useState("");
  const [author, setAuthor] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchBooks();
  }, []);

  useEffect(() => {
    filterBooks();
  }, [keyword, category, author]);

  const fetchBooks = () => {
    setLoading(true);
    setError("");

    try {
      // Real API call when backend is available:
      // const response = await apiClient.get("/books");
      // setBooks(response.data);
      
      // Mock data for now
      setBooks(mockBooks);
    } catch (error) {
      console.error("Failed to fetch books:", error);
      setError("Failed to fetch books.");
    } finally {
      setLoading(false);
    }
  };

  const filterBooks = () => {
    try {
      // Real API calls when backend is available:
      // if (keyword) {
      //   const response = await apiClient.get(`/books/search?keyword=${keyword}`);
      //   setBooks(response.data);
      // } else if (category) {
      //   const response = await apiClient.get(`/books/filter/category?category=${category}`);
      //   setBooks(response.data);
      // } else if (author) {
      //   const response = await apiClient.get(`/books/filter/author?author=${author}`);
      //   setBooks(response.data);
      // } else {
      //   fetchBooks();
      // }
      
      // Mock filtering
      let filteredBooks = mockBooks;
      
      if (keyword) {
        filteredBooks = filteredBooks.filter(book =>
          book.title.toLowerCase().includes(keyword.toLowerCase()) ||
          book.author.toLowerCase().includes(keyword.toLowerCase())
        );
      }
      
      if (category) {
        filteredBooks = filteredBooks.filter(book => book.category === category);
      }
      
      if (author) {
        filteredBooks = filteredBooks.filter(book =>
          book.author.toLowerCase().includes(author.toLowerCase())
        );
      }

      setBooks(filteredBooks);
    } catch (error) {
      console.error("Failed to filter books:", error);
    }
  };

  const handleBookClick = (bookId) => {
    navigate(`/detailBuku`, { state: { bookId } });
  };

  const handleBorrowClick = (book) => {
    navigate(`/pinjamBuku/${book.id}`, { state: { book } });
  };

  return (
    <div className="home-container">
      <h1 className="page-title">Browse Books</h1>

      <div className="search-container">
        <input
          type="text"
          placeholder="Search books by title or author..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="search-input"
        />
      </div>

      <div className="filter-container">
        <div className="filter-group">
          <label>Category</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">All Categories</option>
            <option value="Fantasy">Fantasy</option>
            <option value="Romance">Romance</option>
            <option value="Classic">Classic</option>
            <option value="Science Fiction">Science Fiction</option>
          </select>
        </div>

        <div className="filter-group">
          <label>Author</label>
          <input
            type="text"
            placeholder="Filter by author..."
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
          />
        </div>

        <button
          type="button"
          className="clear-filters-btn"
          onClick={() => {
            setKeyword("");
            setCategory("");
            setAuthor("");
          }}
        >
          Clear Filters
        </button>
      </div>

      <div className="books-container">
        {loading ? (
          <p className="loading">Loading books...</p>
        ) : error ? (
          <p className="error">{error}</p>
        ) : books.length === 0 ? (
          <p className="no-data">No books found</p>
        ) : (
          books.map((book) => (
            <div className="book-card" key={book.id}>
              <div className="book-cover" onClick={() => handleBookClick(book.id)}>
                <img src={book.cover} alt={book.title} />
              </div>
              <div className="book-card-info">
                <h3 className="book-title">{book.title}</h3>
                <p className="book-author">by {book.author}</p>
                <p className="book-category">{book.category}</p>
                <p className="book-stock">Stock: <strong>{book.stock}</strong></p>
                <button
                  type="button"
                  className="borrow-btn-card"
                  onClick={() => handleBorrowClick(book)}
                >
                  Borrow
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
