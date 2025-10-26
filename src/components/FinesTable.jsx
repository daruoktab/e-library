import React, { useState } from 'react';
import '../styles/FinesTable.css';

const mockFines = [
  { id: 1, member: 'John Doe', amount: 5.00, reason: 'Late return', status: 'Unpaid' },
  { id: 2, member: 'Jane Smith', amount: 2.50, reason: 'Damaged book', status: 'Paid' },
];

const FinesTable = () => {
  const [fines, setFines] = useState(mockFines);

  const handlePay = (fineId) => {
    setFines(fines.map(fine => fine.id === fineId ? { ...fine, status: 'Paid' } : fine));
  };

  return (
    <div className="fines-table-container">
      <div className="fines-table-header">
        <h2>Manage Fines</h2>
      </div>
      <table>
        <thead>
          <tr>
            <th>Member</th>
            <th>Amount</th>
            <th>Reason</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {fines.map(fine => (
            <tr key={fine.id}>
              <td>{fine.member}</td>
              <td>${fine.amount.toFixed(2)}</td>
              <td>{fine.reason}</td>
              <td>{fine.status}</td>
              <td>
                {fine.status === 'Unpaid' && (
                  <button onClick={() => handlePay(fine.id)}>Mark as Paid</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FinesTable;
