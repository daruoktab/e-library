import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/categories.css";
import { FaTags, FaBook, FaSearch } from "react-icons/fa";
// import apiClient from "../utils/api.js";

const mockCategories = [
  { id: 1, name: "Fantasy", description: "Magical worlds and adventures", booksCount: 45, icon: "🧙‍♂️", color: "#667eea" },
  { id: 2, name: "Romance", description: "Love stories and relationships", booksCount: 32, icon: "💖", color: "#ec4899" },
  { id: 3, name: "Classic", description: "Timeless literary works", booksCount: 28, icon: "📚", color: "#8b5cf6" },
  { id: 4, name: "Science Fiction", description: "Future and technology", booksCount: 38, icon: "🚀", color: "#3b82f6" },
  { id: 5, name: "Mystery", description: "Thrillers and detective stories", booksCount: 41, icon: "🔍", color: "#f59e0b" },
  { id: 6, name: "Biography", description: "Life stories of notable people", booksCount: 23, icon: "👤", color: "#10b981" },
  { id: 7, name: "History", description: "Historical events and periods", booksCount: 35, icon: "🏛️", color: "#ef4444" },
  { id: 8, name: "Self-Help", description: "Personal development", booksCount: 29, icon: "💡", color: "#f97316" },
];

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [filteredCategories, setFilteredCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    filterCategories();
  }, [searchQuery, categories]);

  const fetchCategories = () => {
    setLoading(true);
    try {
      // Real API call when backend is available:
      // const response = await apiClient.get("/categories");
      // setCategories(response.data);
      
      // Mock data
      setCategories(mockCategories);
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    } finally {
      setLoading(false);
    }
  };

  const filterCategories = () => {
    if (!searchQuery.trim()) {
      setFilteredCategories(categories);
    } else {
      const filtered = categories.filter(category =>
        category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        category.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredCategories(filtered);
    }
  };

  const handleCategoryClick = (categoryId) => {
    navigate(`/categories/${categoryId}`);
  };

  return (
    <div className="categories-container">
      <div className="categories-header">
        <h1 className="page-title">Browse Categories</h1>
        <p className="page-subtitle">Explore books by genre and topic</p>
      </div>

      {/* Search Bar */}
      <div className="search-bar">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search categories..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Categories Grid */}
      {loading ? (
        <p className="loading">Loading categories...</p>
      ) : filteredCategories.length === 0 ? (
        <div className="no-results">
          <FaTags className="no-results-icon" />
          <p>No categories found</p>
        </div>
      ) : (
        <div className="categories-grid">
          {filteredCategories.map((category) => (
            <div
              key={category.id}
              className="category-card"
              onClick={() => handleCategoryClick(category.id)}
              style={{ borderLeft: `6px solid ${category.color}` }}
            >
              <div className="category-icon" style={{ background: `${category.color}15` }}>
                <span className="icon-emoji">{category.icon}</span>
              </div>
              <div className="category-info">
                <h3 className="category-name">{category.name}</h3>
                <p className="category-description">{category.description}</p>
                <div className="category-stats" style={{ color: category.color }}>
                  <FaBook className="stats-icon" />
                  <span>{category.booksCount} Books</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Categories;
