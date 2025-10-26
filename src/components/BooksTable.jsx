import React, { useState } from 'react';
import '../styles/BooksTable.css';

const mockBooks = [
  { id: 1, title: 'The Lord of the Rings', author: 'J.R.R. Tolkien', category: 'Fantasy', stock: 10 },
  { id: 2, title: 'Pride and Prejudice', author: 'Jane Austen', category: 'Romance', stock: 5 },
  { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee', category: 'Classic', stock: 8 },
];

const BooksTable = () => {
  const [books, setBooks] = useState(mockBooks);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);

  const handleAdd = () => {
    setSelectedBook(null);
    setIsModalOpen(true);
  };

  const handleEdit = (book) => {
    setSelectedBook(book);
    setIsModalOpen(true);
  };

  const handleDelete = (bookId) => {
    setBooks(books.filter(book => book.id !== bookId));
  };

  const handleSave = (book) => {
    if (book.id) {
      setBooks(books.map(b => b.id === book.id ? book : b));
    } else {
      setBooks([...books, { ...book, id: Date.now() }]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="books-table-container">
      <div className="books-table-header">
        <h2>Manage Books</h2>
        <button onClick={handleAdd}>Add Book</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Category</th>
            <th>Stock</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map(book => (
            <tr key={book.id}>
              <td>{book.title}</td>
              <td>{book.author}</td>
              <td>{book.category}</td>
              <td>{book.stock}</td>
              <td>
                <button onClick={() => handleEdit(book)}>Edit</button>
                <button onClick={() => handleDelete(book.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {isModalOpen && (
        <BookModal
          book={selectedBook}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

const BookModal = ({ book, onClose, onSave }) => {
  const [formData, setFormData] = useState(
    book || { title: '', author: '', category: '', stock: '' }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2>{book ? 'Edit Book' : 'Add Book'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Title</label>
            <input type="text" name="title" value={formData.title} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Author</label>
            <input type="text" name="author" value={formData.author} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Category</label>
            <input type="text" name="category" value={formData.category} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Stock</label>
            <input type="number" name="stock" value={formData.stock} onChange={handleChange} required />
          </div>
          <div className="modal-actions">
            <button type="submit">Save</button>
            <button type="button" onClick={onClose}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BooksTable;
