import './App.css';
import { useEffect, useMemo, useState } from 'react';

const API_URL =
  'https://geektrust.s3-ap-southeast-1.amazonaws.com/adminui-problem/members.json';
const PAGE_SIZE = 10;

function App() {
  const [employees, setEmployees] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error('Request failed');
        }

        const data = await response.json();
        setEmployees(Array.isArray(data) ? data : []);
      } catch (error) {
        alert('failed to fetch data');
      }
    };

    fetchEmployees();
  }, []);

  const totalPages = Math.ceil(employees.length / PAGE_SIZE) || 1;

  const currentRows = useMemo(() => {
    const startIndex = (currentPage - 1) * PAGE_SIZE;
    return employees.slice(startIndex, startIndex + PAGE_SIZE);
  }, [currentPage, employees]);

  const handlePrevious = () => {
    setCurrentPage((prevPage) => Math.max(prevPage - 1, 1));
  };

  const handleNext = () => {
    setCurrentPage((prevPage) => Math.min(prevPage + 1, totalPages));
  };

  return (
    <main className="app-container">
      <h1>Employee Data Table</h1>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {currentRows.map((employee) => (
            <tr key={employee.id}>
              <td>{employee.id}</td>
              <td>{employee.name}</td>
              <td>{employee.email}</td>
              <td>{employee.role}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination-controls">
        <button type="button" onClick={handlePrevious}>
          Previous
        </button>
        <span>{currentPage}</span>
        <button type="button" onClick={handleNext}>
          Next
        </button>
      </div>
    </main>
  );
}

export default App;
