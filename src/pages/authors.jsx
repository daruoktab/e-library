import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/authors.css";
import { FaUser, FaBook, FaSearch } from "react-icons/fa";
// import apiClient from "../utils/api.js";

const mockAuthors = [
  { id: 1, name: "J.R.R. Tolkien", bio: "English writer and philologist", booksCount: 12, avatar: "https://via.placeholder.com/150?text=JRR" },
  { id: 2, name: "Jane Austen", bio: "English novelist", booksCount: 8, avatar: "https://via.placeholder.com/150?text=JA" },
  { id: 3, name: "Harper Lee", bio: "American novelist", booksCount: 3, avatar: "https://via.placeholder.com/150?text=HL" },
  { id: 4, name: "Tere Liye", bio: "Indonesian novelist", booksCount: 25, avatar: "https://via.placeholder.com/150?text=TL" },
  { id: 5, name: "Andrea Hirata", bio: "Indonesian writer", booksCount: 15, avatar: "https://via.placeholder.com/150?text=AH" },
  { id: 6, name: "Dee Lestari", bio: "Indonesian singer and writer", booksCount: 10, avatar: "https://via.placeholder.com/150?text=DL" },
];

const Authors = () => {
  const [authors, setAuthors] = useState([]);
  const [filteredAuthors, setFilteredAuthors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchAuthors();
  }, []);

  useEffect(() => {
    filterAuthors();
  }, [searchQuery, authors]);

  const fetchAuthors = () => {
    setLoading(true);
    try {
      // Real API call when backend is available:
      // const response = await apiClient.get("/authors");
      // setAuthors(response.data);
      
      // Mock data
      setAuthors(mockAuthors);
    } catch (error) {
      console.error("Failed to fetch authors:", error);
    } finally {
      setLoading(false);
    }
  };

  const filterAuthors = () => {
    if (!searchQuery.trim()) {
      setFilteredAuthors(authors);
    } else {
      const filtered = authors.filter(author =>
        author.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredAuthors(filtered);
    }
  };

  const handleAuthorClick = (authorId) => {
    navigate(`/authors/${authorId}`);
  };

  return (
    <div className="authors-container">
      <div className="authors-header">
        <h1 className="page-title">Browse Authors</h1>
        <p className="page-subtitle">Discover books by your favorite authors</p>
      </div>

      {/* Search Bar */}
      <div className="search-bar">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search authors by name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Authors Grid */}
      {loading ? (
        <p className="loading">Loading authors...</p>
      ) : filteredAuthors.length === 0 ? (
        <div className="no-results">
          <FaUser className="no-results-icon" />
          <p>No authors found</p>
        </div>
      ) : (
        <div className="authors-grid">
          {filteredAuthors.map((author) => (
            <div
              key={author.id}
              className="author-card"
              onClick={() => handleAuthorClick(author.id)}
            >
              <div className="author-avatar">
                <img src={author.avatar} alt={author.name} />
              </div>
              <div className="author-info">
                <h3 className="author-name">{author.name}</h3>
                <p className="author-bio">{author.bio}</p>
                <div className="author-stats">
                  <FaBook className="stats-icon" />
                  <span>{author.booksCount} Books</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Authors;
