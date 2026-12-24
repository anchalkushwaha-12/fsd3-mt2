import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

function ComplaintList({ complaints, onDelete }) {
  const dialogRef = useRef(null);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const openDeleteDialog = (complaint) => {
    setSelectedComplaint(complaint);
    dialogRef.current?.showModal();
  };

  const closeDialog = () => {
    dialogRef.current?.close();
    setSelectedComplaint(null);
  };

  const confirmDelete = async () => {
    if (!selectedComplaint) return;
    setIsDeleting(true);
    try {
      await onDelete(selectedComplaint._id);
      closeDialog();
    } finally {
      setIsDeleting(false);
    }
  };

  if (!complaints.length) {
    return (
      <div className="card empty-state">
        <p>No complaints found matching your criteria.</p>
        <Link to="/submit" className="btn btn-primary">
          Submit a Complaint
        </Link>
      </div>
    );
  }

  return (
    <>
      <div
        tabIndex={0}
        role="region"
        aria-labelledby="complaints-table-caption"
        className="table-wrapper"
      >
        <table className="complaints-table">
          <caption id="complaints-table-caption">
            Submitted Campus Facility Complaints ({complaints.length})
          </caption>
          <thead>
            <tr>
              <th scope="col">Roll No</th>
              <th scope="col">Student</th>
              <th scope="col">Category</th>
              <th scope="col">Location</th>
              <th scope="col">Status</th>
              <th scope="col">Submitted</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((complaint) => (
              <tr key={complaint._id}>
                <th scope="row">{complaint.rollNumber}</th>
                <td>{complaint.studentName}</td>
                <td>{complaint.category}</td>
                <td>{complaint.location}</td>
                <td>
                  <StatusBadge status={complaint.status} />
                </td>
                <td>
                  {complaint.createdAt
                    ? new Date(complaint.createdAt).toLocaleDateString()
                    : '—'}
                </td>
                <td>
                  <div className="table-actions">
                    <Link
                      to={`/complaints/${complaint._id}`}
                      className="btn btn-secondary btn-sm"
                    >
                      View Details
                    </Link>
                    {onDelete && (
                      <button
                        type="button"
                        className="btn btn-danger btn-sm"
                        onClick={() => openDeleteDialog(complaint)}
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <dialog ref={dialogRef} aria-labelledby="delete-dialog-title">
        <h1 id="delete-dialog-title" style={{ marginTop: 0, fontSize: '1.25rem' }}>
          Delete this complaint?
        </h1>
        <p style={{ color: 'var(--text-muted)' }}>
          {selectedComplaint
            ? `This will permanently remove the ${selectedComplaint.category} complaint for ${selectedComplaint.rollNumber}.`
            : 'This action cannot be undone.'}
        </p>
        <div className="dialog-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={closeDialog}
            autoFocus
            disabled={isDeleting}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={confirmDelete}
            disabled={isDeleting}
          >
            {isDeleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </dialog>
    </>
  );
}

export default ComplaintList;
