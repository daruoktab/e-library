import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/categoryDetail.css";
import { FaArrowLeft, FaBook } from "react-icons/fa";
// import apiClient from "../utils/api.js";

const mockCategoryData = {
  1: {
    id: 1,
    name: "Fantasy",
    description: "Step into magical worlds filled with wonder, adventure, and imagination. Fantasy literature transports readers to realms where anything is possible.",
    icon: "🧙‍♂️",
    color: "#667eea",
    booksCount: 45,
    books: [
      { id: 1, title: "The Lord of the Rings", author: "J.R.R. Tolkien", stock: 10, cover: "https://via.placeholder.com/150x200?text=LOTR" },
      { id: 11, title: "The Hobbit", author: "J.R.R. Tolkien", stock: 8, cover: "https://via.placeholder.com/150x200?text=Hobbit" },
      { id: 12, title: "Harry Potter", author: "J.K. Rowling", stock: 15, cover: "https://via.placeholder.com/150x200?text=HP" },
    ],
  },
  2: {
    id: 2,
    name: "Romance",
    description: "Explore the depths of human emotion through captivating love stories that will touch your heart.",
    icon: "💖",
    color: "#ec4899",
    booksCount: 32,
    books: [
      { id: 2, title: "Pride and Prejudice", author: "Jane Austen", stock: 5, cover: "https://via.placeholder.com/150x200?text=P&P" },
    ],
  },
};

const CategoryDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchCategoryDetails();
  }, [id]);

  const fetchCategoryDetails = () => {
    setLoading(true);
    try {
      // Real API call when backend is available:
      // const response = await apiClient.get(`/categories/${id}`);
      // setCategory(response.data);
      
      // Mock data
      setCategory(mockCategoryData[id] || mockCategoryData[1]);
    } catch (error) {
      console.error("Failed to fetch category details:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleBookClick = (bookId) => {
    navigate(`/detailBuku`, { state: { bookId } });
  };

  const handleBorrowClick = (book) => {
    navigate(`/pinjamBuku/${book.id}`, { state: { book } });
  };

  if (loading) {
    return (
      <div className="category-detail-container">
        <p className="loading">Loading category details...</p>
      </div>
    );
  }

  if (!category) {
    return (
      <div className="category-detail-container">
        <p className="error">Category not found</p>
      </div>
    );
  }

  return (
    <div className="category-detail-container">
      <button type="button" className="back-btn" onClick={() => navigate(-1)}>
        <FaArrowLeft /> Back
      </button>

      {/* Category Header */}
      <div className="category-header" style={{ background: `linear-gradient(135deg, ${category.color}15 0%, ${category.color}05 100%)` }}>
        <div className="category-icon-large" style={{ background: `${category.color}25` }}>
          <span className="icon-emoji-large">{category.icon}</span>
        </div>
        <div className="category-info-detail">
          <h1 className="category-name-large" style={{ color: category.color }}>{category.name}</h1>
          <p className="category-description-detail">{category.description}</p>
          <div className="category-stats-detail">
            <div className="stat-item" style={{ background: `${category.color}15`, color: category.color }}>
              <FaBook className="stat-icon" />
              <span>{category.booksCount} Books Available</span>
            </div>
          </div>
        </div>
      </div>

      {/* Books in Category */}
      <div className="category-books-section">
        <h2 className="section-title">Books in {category.name}</h2>
        <div className="books-grid">
          {category.books && category.books.length > 0 ? (
            category.books.map((book) => (
              <div key={book.id} className="book-card">
                <div className="book-cover-wrapper" onClick={() => handleBookClick(book.id)}>
                  <img src={book.cover} alt={book.title} className="book-cover" />
                  <div className="book-overlay">
                    <span>View Details</span>
                  </div>
                </div>
                <div className="book-info">
                  <h3 className="book-title">{book.title}</h3>
                  <p className="book-author">by {book.author}</p>
                  <p className="book-stock">Stock: <strong>{book.stock}</strong></p>
                  <button
                    type="button"
                    className="borrow-btn"
                    onClick={() => handleBorrowClick(book)}
                    style={{ background: `linear-gradient(135deg, ${category.color} 0%, ${category.color}dd 100%)` }}
                  >
                    Borrow Book
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="no-books">No books available in this category</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CategoryDetail;
