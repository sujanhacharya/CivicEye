import React, { useState } from 'react';
import styles from './ReportForm.module.css';

const ReportForm = () => {
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Get data from form
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    
    // --- API Call Simulation ---
    // axiosInstance.post('/reports', formData, {
    //   headers: { 'Content-Type': 'multipart/form-data' }
    // })
    // .then(res => setSuccess(true))
    // .catch(err => console.error(err));
    console.log('Submitting report:', data);
    setSuccess(true);
    e.target.reset();
  };

  return (
    <div className="container">
      <div className={styles.formContainer}>
        <h1 className={styles.title}>Report a New Issue</h1>
        <p className={styles.subtitle}>
          Your report helps improve our community. Please be as detailed as possible.
        </p>

        {success && (
          <div className={styles.successMessage}>
            <strong>Success!</strong> Your report has been submitted.
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title</label>
            <input type="text" id="title" name="title" required />
          </div>
          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" required></textarea>
          </div>
          <div className="form-group">
            <label htmlFor="category">Category</label>
            <select id="category" name="category" required>
              <option value="">-- Select a Category --</option>
              <option value="Roads">Roads (Potholes, Signs)</option>
              <option value="Infrastructure">Infrastructure (Streetlights)</option>
              <option value="Waste">Waste (Overflowing Bins)</option>
              <option value="Parks">Parks & Recreation</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="location">Location (Address or Description)</label>
            <input type="text" id="location" name="location" required />
          </div>
          <div className="form-group">
            <label htmlFor="image">Upload Image (Optional)</label>
            <input type="file" id="image" name="image" accept="image/*" />
          </div>
          
          <button type="submit">Submit Report</button>
        </form>
      </div>
    </div>
  );
};

export default ReportForm;