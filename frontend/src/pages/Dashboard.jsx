import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDashboardStats } from '../services/dashboard.service';
import { getAllComplaints, deleteComplaint } from '../services/complaint.service';
import ComplaintList from '../components/ComplaintList';

function Dashboard() {
  const [stats, setStats] = useState({
    totalComplaints: 0,
    pendingComplaints: 0,
    inProgressComplaints: 0,
    resolvedComplaints: 0,
  });
  const [recentComplaints, setRecentComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = async () => {
    setLoading(true);
    setError('');
    try {
      const [statsData, complaintsData] = await Promise.all([
        getDashboardStats(),
        getAllComplaints(),
      ]);
      setStats(statsData);
      setRecentComplaints(complaintsData.slice(0, 5));
    } catch (err) {
      setError(err.message || 'Unable to load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const handleDelete = async (id) => {
    try {
      await deleteComplaint(id);
      await loadDashboard();
    } catch (err) {
      setError(err.message || 'Failed to delete complaint.');
    }
  };

  return (
    <section aria-labelledby="dashboard-heading">
      <div className="page-header">
        <div>
          <h1 id="dashboard-heading" className="page-title">
            Complaint Dashboard
          </h1>
          <p className="page-subtitle">
            Overview of campus facility complaints and resolution status.
          </p>
        </div>
        <Link to="/submit" className="btn btn-primary">
          + Submit Complaint
        </Link>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {loading ? (
        <div className="card" role="status" aria-live="polite">
          Loading dashboard statistics...
        </div>
      ) : (
        <>
          <div className="stats-grid" aria-label="Complaint statistics">
            <article className="stat-card">
              <p className="stat-label">Total Complaints</p>
              <p className="stat-value">{stats.totalComplaints}</p>
            </article>
            <article className="stat-card stat-card--pending">
              <p className="stat-label">Pending</p>
              <p className="stat-value">{stats.pendingComplaints}</p>
            </article>
            <article className="stat-card stat-card--progress">
              <p className="stat-label">In Progress</p>
              <p className="stat-value">{stats.inProgressComplaints}</p>
            </article>
            <article className="stat-card stat-card--resolved">
              <p className="stat-label">Resolved</p>
              <p className="stat-value">{stats.resolvedComplaints}</p>
            </article>
          </div>

          <div className="page-header" style={{ marginTop: '1rem' }}>
            <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Recent Complaints</h2>
            <Link to="/complaints" className="btn btn-secondary btn-sm">
              View All Complaints
            </Link>
          </div>

          <ComplaintList complaints={recentComplaints} onDelete={handleDelete} />
        </>
      )}
    </section>
  );
}

export default Dashboard;
