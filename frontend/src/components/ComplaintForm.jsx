import { useState } from 'react';

export const COMPLAINT_CATEGORIES = [
  'Classroom',
  'Laboratory',
  'Library',
  'Washroom',
  'Electricity',
  'Internet',
  'Other',
];

const INITIAL_FORM = {
  studentName: '',
  rollNumber: '',
  email: '',
  category: '',
  location: '',
  description: '',
};

function ComplaintForm({ onSubmit, isSubmitting }) {
  const [formData, setFormData] = useState(INITIAL_FORM);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await onSubmit(formData);
    if (success) {
      setFormData(INITIAL_FORM);
      e.target.reset();
    }
  };

  return (
    <form className="complaint-form" onSubmit={handleSubmit} aria-labelledby="submit-form-heading">
      <div className="form-group">
        <label htmlFor="studentName" className="form-label">
          Student Name <span className="required-mark" aria-hidden="true">*</span>
        </label>
        <input
          type="text"
          id="studentName"
          name="studentName"
          className="form-control"
          value={formData.studentName}
          onChange={handleChange}
          required
          minLength={2}
          maxLength={100}
          autoComplete="name"
          placeholder="e.g., Anchal Kushwaha"
        />
        <div className="error-msg">
          <span role="img" aria-label="Error">❌</span> Please enter your full name (at least 2 characters).
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="rollNumber" className="form-label">
          Roll Number <span className="required-mark" aria-hidden="true">*</span>
        </label>
        <input
          type="text"
          id="rollNumber"
          name="rollNumber"
          className="form-control"
          value={formData.rollNumber}
          onChange={handleChange}
          required
          maxLength={50}
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="e.g., 2500320100191"
        />
        <div className="error-msg">
          <span role="img" aria-label="Error">❌</span> Please enter your roll number.
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="email" className="form-label">
          Email Address <span className="required-mark" aria-hidden="true">*</span>
        </label>
        <span id="email-hint" className="form-hint">Format: student@university.edu</span>
        <input
          type="email"
          id="email"
          name="email"
          className="form-control"
          value={formData.email}
          onChange={handleChange}
          required
          autoComplete="email"
          aria-describedby="email-hint"
          placeholder="student@university.edu"
        />
        <div className="error-msg">
          <span role="img" aria-label="Error">❌</span> Enter a valid email address in the format you@example.com.
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="category" className="form-label">
          Facility Category <span className="required-mark" aria-hidden="true">*</span>
        </label>
        <select
          id="category"
          name="category"
          className="form-control"
          value={formData.category}
          onChange={handleChange}
          required
        >
          <option value="">Select a category</option>
          {COMPLAINT_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <div className="error-msg">
          <span role="img" aria-label="Error">❌</span> Please choose a facility category.
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="location" className="form-label">
          Location <span className="required-mark" aria-hidden="true">*</span>
        </label>
        <input
          type="text"
          id="location"
          name="location"
          className="form-control"
          value={formData.location}
          onChange={handleChange}
          required
          maxLength={150}
          placeholder="e.g., Block B, Room 204"
        />
        <div className="error-msg">
          <span role="img" aria-label="Error">❌</span> Please specify the campus location.
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="description" className="form-label">
          Complaint Description <span className="required-mark" aria-hidden="true">*</span>
        </label>
        <span id="desc-hint" className="form-hint">Minimum 10 characters describing the issue.</span>
        <textarea
          id="description"
          name="description"
          className="form-control"
          value={formData.description}
          onChange={handleChange}
          required
          minLength={10}
          maxLength={2000}
          aria-describedby="desc-hint"
          placeholder="Describe the facility issue in detail..."
        />
        <div className="error-msg">
          <span role="img" aria-label="Error">❌</span> Please provide a description of at least 10 characters.
        </div>
      </div>

      <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
      </button>
    </form>
  );
}

export default ComplaintForm;
