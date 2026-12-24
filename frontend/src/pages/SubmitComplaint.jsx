import { useState } from 'react';
import { Link } from 'react-router-dom';
import ComplaintForm from '../components/ComplaintForm';
import { createComplaint } from '../services/complaint.service';

function SubmitComplaint() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', message: '', createdId: '' });

  const handleSubmit = async (formData) => {
    setIsSubmitting(true);
    setFeedback({ type: '', message: '', createdId: '' });
    try {
      const created = await createComplaint(formData);
      setFeedback({
        type: 'success',
        message: 'Your complaint has been submitted successfully with status Pending.',
        createdId: created._id,
      });
      return true;
    } catch (err) {
      setFeedback({
        type: 'error',
        message: err.message || 'Failed to submit complaint.',
        createdId: '',
      });
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section aria-labelledby="submit-form-heading">
      <div className="page-header">
        <div>
          <h1 id="submit-form-heading" className="page-title">
            Submit a Facility Complaint
          </h1>
          <p className="page-subtitle">
            Report an issue with any campus classroom, lab, library, or utility.
          </p>
        </div>
      </div>

      {feedback.message && (
        <div
          className={`alert ${feedback.type === 'success' ? 'alert-success' : 'alert-error'}`}
          role="status"
          aria-live="polite"
        >
          {feedback.message}{' '}
          {feedback.createdId && (
            <Link to={`/complaints/${feedback.createdId}`} style={{ fontWeight: 700 }}>
              View Complaint Details
            </Link>
          )}
        </div>
      )}

      <div className="card">
        <ComplaintForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
      </div>
    </section>
  );
}

export default SubmitComplaint;
