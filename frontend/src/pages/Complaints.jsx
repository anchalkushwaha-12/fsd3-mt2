import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { COMPLAINT_CATEGORIES } from '../components/ComplaintForm';
import ComplaintList from '../components/ComplaintList';
import { getAllComplaints, deleteComplaint } from '../services/complaint.service';

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Resolved'];

function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [rollNumber, setRollNumber] = useState('');
  const [category, setCategory] = useState('All');
  const [status, setStatus] = useState('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  const fetchComplaints = useCallback(async (filters) => {
    setLoading(true);
    setError('');
    try {
      const data = await getAllComplaints(filters);
      setComplaints(data);
    } catch (err) {
      setError(err.message || 'Failed to load complaints.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchComplaints({ rollNumber, category, status });
  }, [category, status, fetchComplaints]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchComplaints({ rollNumber, category, status });
  };

  const handleReset = () => {
    setRollNumber('');
    setCategory('All');
    setStatus('All');
    fetchComplaints({ rollNumber: '', category: 'All', status: 'All' });
  };

  const handleDelete = async (id) => {
    setError('');
    setStatusMessage('');
    try {
      await deleteComplaint(id);
      setStatusMessage('Complaint deleted successfully.');
      await fetchComplaints({ rollNumber, category, status });
    } catch (err) {
      setError(err.message || 'Failed to delete complaint.');
    }
  };

  return (
    <section aria-labelledby="all-complaints-heading">
      <div className="page-header">
        <div>
          <h1 id="all-complaints-heading" className="page-title">
            All Complaints
          </h1>
          <p className="page-subtitle">
            Search by roll number or filter by category and status.
          </p>
        </div>
        <Link to="/submit" className="btn btn-primary">
          + New Complaint
        </Link>
      </div>

      <search className="card" style={{ marginBottom: '1.5rem' }}>
        <form className="filter-bar" onSubmit={handleSearchSubmit}>
          <div className="form-group" style={{ marginBlockEnd: 0 }}>
            <label htmlFor="search-roll" className="form-label">
              Search by Roll Number
            </label>
            <input
              type="search"
              id="search-roll"
              name="rollNumber"
              className="form-control"
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              placeholder="Enter roll number..."
            />
          </div>

          <div className="form-group" style={{ marginBlockEnd: 0 }}>
            <label htmlFor="filter-category" className="form-label">
              Category
            </label>
            <select
              id="filter-category"
              name="category"
              className="form-control"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="All">All Categories</option>
              {COMPLAINT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group" style={{ marginBlockEnd: 0 }}>
            <label htmlFor="filter-status" className="form-label">
              Status
            </label>
            <select
              id="filter-status"
              name="status"
              className="form-control"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="All">All Statuses</option>
              {STATUS_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-actions">
            <button type="submit" className="btn btn-primary">
              Search
            </button>
            <button type="button" className="btn btn-secondary" onClick={handleReset}>
              Reset
            </button>
          </div>
        </form>
      </search>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {statusMessage && (
        <div className="alert alert-success" role="status" aria-live="polite">
          {statusMessage}
        </div>
      )}

      {loading ? (
        <div className="card" role="status" aria-live="polite">
          Loading complaints...
        </div>
      ) : (
        <ComplaintList complaints={complaints} onDelete={handleDelete} />
      )}
    </section>
  );
}

export default Complaints;
