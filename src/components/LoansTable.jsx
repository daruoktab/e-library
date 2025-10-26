import React, { useState } from 'react';
import '../styles/LoansTable.css';

const mockLoans = [
  { id: 1, bookTitle: 'The Lord of the Rings', member: 'John Doe', loanDate: '2025-10-20', dueDate: '2025-11-03', status: 'On Loan' },
  { id: 2, bookTitle: 'Pride and Prejudice', member: 'Jane Smith', loanDate: '2025-10-15', dueDate: '2025-10-29', status: 'On Loan' },
  { id: 3, bookTitle: 'To Kill a Mockingbird', member: 'Bob Johnson', loanDate: '2025-09-10', dueDate: '2025-09-24', status: 'Returned' },
];

const LoansTable = () => {
  const [loans, setLoans] = useState(mockLoans);

  const handleReturn = (loanId) => {
    setLoans(loans.map(loan => loan.id === loanId ? { ...loan, status: 'Returned' } : loan));
  };

  const handleExtend = (loanId) => {
    // In a real app, you would calculate the new due date
    alert(`Extending loan ${loanId}`);
  };

  return (
    <div className="loans-table-container">
      <div className="loans-table-header">
        <h2>Manage Loans</h2>
      </div>
      <table>
        <thead>
          <tr>
            <th>Book Title</th>
            <th>Member</th>
            <th>Loan Date</th>
            <th>Due Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {loans.map(loan => (
            <tr key={loan.id}>
              <td>{loan.bookTitle}</td>
              <td>{loan.member}</td>
              <td>{loan.loanDate}</td>
              <td>{loan.dueDate}</td>
              <td>{loan.status}</td>
              <td>
                {loan.status === 'On Loan' && (
                  <>
                    <button onClick={() => handleReturn(loan.id)}>Return</button>
                    <button onClick={() => handleExtend(loan.id)}>Extend</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LoansTable;
