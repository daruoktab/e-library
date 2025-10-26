import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../styles/authorDetail.css";
import { FaArrowLeft, FaBook } from "react-icons/fa";
// import apiClient from "../utils/api.js";

const mockAuthorData = {
  1: {
    id: 1,
    name: "J.R.R. Tolkien",
    bio: "John Ronald Reuel Tolkien was an English writer and philologist. He was the author of the high fantasy works The Hobbit and The Lord of the Rings.",
    avatar: "https://via.placeholder.com/200?text=JRR",
    booksCount: 12,
    books: [
      { id: 1, title: "The Lord of the Rings", category: "Fantasy", stock: 10, cover: "https://via.placeholder.com/150x200?text=LOTR" },
      { id: 11, title: "The Hobbit", category: "Fantasy", stock: 8, cover: "https://via.placeholder.com/150x200?text=Hobbit" },
      { id: 12, title: "The Silmarillion", category: "Fantasy", stock: 5, cover: "https://via.placeholder.com/150x200?text=Silmarillion" },
    ],
  },
  2: {
    id: 2,
    name: "Jane Austen",
    bio: "Jane Austen was an English novelist known primarily for her six major novels, which interpret, critique and comment upon the British landed gentry at the end of the 18th century.",
    avatar: "https://via.placeholder.com/200?text=JA",
    booksCount: 8,
    books: [
      { id: 2, title: "Pride and Prejudice", category: "Romance", stock: 5, cover: "https://via.placeholder.com/150x200?text=P&P" },
      { id: 13, title: "Sense and Sensibility", category: "Romance", stock: 4, cover: "https://via.placeholder.com/150x200?text=S&S" },
    ],
  },
};

const AuthorDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [author, setAuthor] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAuthorDetails();
  }, [id]);

  const fetchAuthorDetails = () => {
    setLoading(true);
    try {
      // Real API call when backend is available:
      // const response = await apiClient.get(`/authors/${id}`);
      // setAuthor(response.data);
      
      // Mock data
      setAuthor(mockAuthorData[id] || mockAuthorData[1]);
    } catch (error) {
      console.error("Failed to fetch author details:", error);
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
      <div className="author-detail-container">
        <p className="loading">Loading author details...</p>
      </div>
    );
  }

  if (!author) {
    return (
      <div className="author-detail-container">
        <p className="error">Author not found</p>
      </div>
    );
  }

  return (
    <div className="author-detail-container">
      <button type="button" className="back-btn" onClick={() => navigate(-1)}>
        <FaArrowLeft /> Back
      </button>

      {/* Author Header */}
      <div className="author-header">
        <div className="author-avatar-large">
          <img src={author.avatar} alt={author.name} />
        </div>
        <div className="author-info-detail">
          <h1 className="author-name-large">{author.name}</h1>
          <p className="author-bio-detail">{author.bio}</p>
          <div className="author-stats-detail">
            <div className="stat-item">
              <FaBook className="stat-icon" />
              <span>{author.booksCount} Books Published</span>
            </div>
          </div>
        </div>
      </div>

      {/* Books by Author */}
      <div className="author-books-section">
        <h2 className="section-title">Books by {author.name}</h2>
        <div className="books-grid">
          {author.books && author.books.length > 0 ? (
            author.books.map((book) => (
              <div key={book.id} className="book-card">
                <div className="book-cover-wrapper" onClick={() => handleBookClick(book.id)}>
                  <img src={book.cover} alt={book.title} className="book-cover" />
                  <div className="book-overlay">
                    <span>View Details</span>
                  </div>
                </div>
                <div className="book-info">
                  <h3 className="book-title">{book.title}</h3>
                  <p className="book-category">{book.category}</p>
                  <p className="book-stock">Stock: <strong>{book.stock}</strong></p>
                  <button
                    type="button"
                    className="borrow-btn"
                    onClick={() => handleBorrowClick(book)}
                  >
                    Borrow Book
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p className="no-books">No books available for this author</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthorDetail;
