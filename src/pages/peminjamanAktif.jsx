import React, { useEffect, useState } from "react";
import "../styles/peminjamanAktif.css";

const mockLoans = [
  { id: 1, bookTitle: 'The Lord of the Rings', dueDate: '2025-11-03', status: 'On Loan', cover: 'https://via.placeholder.com/150x200?text=Book+Cover' },
  { id: 2, bookTitle: 'Pride and Prejudice', dueDate: '2025-10-29', status: 'On Loan', cover: 'https://via.placeholder.com/150x200?text=Book+Cover' },
  { id: 3, bookTitle: 'To Kill a Mockingbird', dueDate: '2025-10-20', status: 'Overdue', cover: 'https://via.placeholder.com/150x200?text=Book+Cover' },
];

export default function PeminjamanAktif() {
  const [loans, setLoans] = useState([]);

  useEffect(() => {
    // Simulate fetching active loans
    setLoans(mockLoans);
  }, []);

  return (
    <div className="peminjaman-container">
      <h2 className="judul-halaman">Active Loans</h2>

      <div className="info-section">
        {loans.length > 0 ? (
          <p>You have {loans.length} active loans.</p>
        ) : (
          <p>You have no active loans.</p>
        )}
      </div>

      <div className="daftar-buku">
        {loans.map((loan) => (
          <div className="buku-card" key={loan.id}>
            <img src={loan.cover} alt={loan.bookTitle} className="buku-cover" />
            <div className="buku-info">
              <p className="buku-judul">{loan.bookTitle}</p>
              <p className="buku-due-date">Due Date: {loan.dueDate}</p>
              <div className="buku-status">
                <span
                  className={`status-dot ${
                    loan.status === "On Loan" ? "green" : "red"
                  }`}
                ></span>
                <span>{loan.status}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
