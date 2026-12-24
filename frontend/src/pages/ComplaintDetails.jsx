import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge';
import {
  getComplaintById,
  updateComplaint,
  deleteComplaint,
} from '../services/complaint.service';

const STATUS_OPTIONS = ['Pending', 'In Progress', 'Resolved'];

function ComplaintDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dialogRef = useRef(null);

  const [complaint, setComplaint] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState('Pending');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    let active = true;
    const loadComplaint = async () => {
      setLoading(true);
      setError('');
      try {
        const data = await getComplaintById(id);
        if (active) {
          setComplaint(data);
          setSelectedStatus(data.status);
        }
      } catch (err) {
        if (active) {
          setError(err.message || 'Unable to load complaint details.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };
    loadComplaint();
    return () => {
      active = false;
    };
  }, [id]);

  const handleStatusUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setFeedback('');
    try {
      const updated = await updateComplaint(id, { status: selectedStatus });
      setComplaint(updated);
      setFeedback(`Status updated to "${updated.status}".`);
    } catch (err) {
      setError(err.message || 'Failed to update status.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    setError('');
    try {
      await deleteComplaint(id);
      dialogRef.current?.close();
      navigate('/complaints');
    } catch (err) {
      setError(err.message || 'Failed to delete complaint.');
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="card" role="status" aria-live="polite">
        Loading complaint details...
      </div>
    );
  }

  if (error && !complaint) {
    return (
      <section>
        <div className="alert alert-error" role="alert">
          {error}
        </div>
        <Link to="/complaints" className="btn btn-secondary">
          Back to All Complaints
        </Link>
      </section>
    );
  }

  return (
    <section aria-labelledby="complaint-details-heading">
      <div className="page-header">
        <div>
          <h1 id="complaint-details-heading" className="page-title">
            Complaint Details
          </h1>
          <p className="page-subtitle">
            Review full complaint information and update its resolution status.
          </p>
        </div>
        <Link to="/complaints" className="btn btn-secondary">
          Back to All Complaints
        </Link>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {feedback && (
        <div className="alert alert-success" role="status" aria-live="polite">
          {feedback}
        </div>
      )}

      {complaint && (
        <div className="card">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '0.75rem',
              marginBottom: '1.25rem',
            }}
          >
            <h2 style={{ margin: 0, fontSize: '1.25rem' }}>
              {complaint.category} Issue — {complaint.location}
            </h2>
            <StatusBadge status={complaint.status} />
          </div>

          <dl className="details-grid">
            <div className="detail-item">
              <dt>Student Name</dt>
              <dd>{complaint.studentName}</dd>
            </div>
            <div className="detail-item">
              <dt>Roll Number</dt>
              <dd>{complaint.rollNumber}</dd>
            </div>
            <div className="detail-item">
              <dt>Email</dt>
              <dd>{complaint.email}</dd>
            </div>
            <div className="detail-item">
              <dt>Category</dt>
              <dd>{complaint.category}</dd>
            </div>
            <div className="detail-item">
              <dt>Location</dt>
              <dd>{complaint.location}</dd>
            </div>
            <div className="detail-item">
              <dt>Submitted On</dt>
              <dd>{new Date(complaint.createdAt).toLocaleString()}</dd>
            </div>
            <div className="detail-item">
              <dt>Last Updated</dt>
              <dd>{new Date(complaint.updatedAt).toLocaleString()}</dd>
            </div>
          </dl>

          <h3 style={{ marginBottom: '0.5rem', fontSize: '1rem' }}>Description</h3>
          <div className="description-box">{complaint.description}</div>

          <form className="status-update-form" onSubmit={handleStatusUpdate}>
            <div className="form-group" style={{ marginBlockEnd: 0, minWidth: '220px' }}>
              <label htmlFor="status-select" className="form-label">
                Update Status
              </label>
              <select
                id="status-select"
                name="status"
                className="form-control"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                {STATUS_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? 'Updating...' : 'Update Status'}
            </button>

            <button
              type="button"
              className="btn btn-danger"
              onClick={() => dialogRef.current?.showModal()}
              style={{ marginInlineStart: 'auto' }}
            >
              Delete Complaint
            </button>
          </form>
        </div>
      )}

      <dialog ref={dialogRef} aria-labelledby="detail-delete-title">
        <h1 id="detail-delete-title" style={{ marginTop: 0, fontSize: '1.25rem' }}>
          Delete this complaint?
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          This action will permanently delete this complaint record from the database.
        </p>
        <div className="dialog-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => dialogRef.current?.close()}
            autoFocus
            disabled={deleting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={handleDelete}
            disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </dialog>
    </section>
  );
}

export default ComplaintDetails;
