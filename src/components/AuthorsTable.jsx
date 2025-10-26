import React, { useState } from 'react';
import '../styles/AuthorsTable.css';

const mockAuthors = [
  { id: 1, name: 'J.R.R. Tolkien', country: 'United Kingdom' },
  { id: 2, name: 'Jane Austen', country: 'United Kingdom' },
  { id: 3, name: 'Harper Lee', country: 'United States' },
];

const AuthorsTable = () => {
  const [authors, setAuthors] = useState(mockAuthors);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedAuthor, setSelectedAuthor] = useState(null);

  const handleAdd = () => {
    setSelectedAuthor(null);
    setIsModalOpen(true);
  };

  const handleEdit = (author) => {
    setSelectedAuthor(author);
    setIsModalOpen(true);
  };

  const handleDelete = (authorId) => {
    setAuthors(authors.filter(author => author.id !== authorId));
  };

  const handleSave = (author) => {
    if (author.id) {
      setAuthors(authors.map(a => a.id === author.id ? author : a));
    } else {
      setAuthors([...authors, { ...author, id: Date.now() }]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="authors-table-container">
      <div className="authors-table-header">
        <h2>Manage Authors</h2>
        <button onClick={handleAdd}>Add Author</button>
      </div>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Country</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {authors.map(author => (
            <tr key={author.id}>
              <td>{author.name}</td>
              <td>{author.country}</td>
              <td>
                <button onClick={() => handleEdit(author)}>Edit</button>
                <button onClick={() => handleDelete(author.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {isModalOpen && (
        <AuthorModal
          author={selectedAuthor}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSave}
        />
      )}
    </div>
  );
};

const AuthorModal = ({ author, onClose, onSave }) => {
  const [formData, setFormData] = useState(
    author || { name: '', country: '' }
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
        <h2>{author ? 'Edit Author' : 'Add Author'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Country</label>
            <input type="text" name="country" value={formData.country} onChange={handleChange} required />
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

export default AuthorsTable;
