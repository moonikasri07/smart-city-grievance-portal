import { useState } from 'react';
import { submitComplaint } from '../api/complaints';
import CustomDropdown from './CustomDropdown';

const complaintTypes = ['Electricity', 'Water', 'Road', 'Garbage', 'Streetlight'];

function ComplaintForm({ addComplaint }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [type, setType] = useState(complaintTypes[0]);
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [attachmentName, setAttachmentName] = useState('');
  const [success, setSuccess] = useState('');
  const [generatedId, setGeneratedId] = useState('');
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    setAttachmentName(file ? file.name : '');
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSuccess('');
    setGeneratedId('');
    setIsError(false);

    if (!name.trim() || !email.trim() || !description.trim()) {
      setSuccess('Please fill in your name, email and complaint details.');
      setIsError(true);
      return;
    }

    setIsSubmitting(true);

    try {
      const savedComplaint = await submitComplaint({
        name: name.trim(),
        email: email.trim(),
        type,
        description: description.trim(),
        location: location.trim() || 'Not specified',
        image: attachmentName || '',
        status: 'Pending',
      });

      addComplaint({
        id: savedComplaint._id || savedComplaint.id,
        title: `${savedComplaint.type} issue reported by ${savedComplaint.name}`,
        type: savedComplaint.type,
        location: savedComplaint.location || location.trim() || 'Not specified',
        description: savedComplaint.description,
        attachment: attachmentName,
        status: savedComplaint.status,
        createdAt: savedComplaint.createdAt
          ? new Date(savedComplaint.createdAt).toISOString().slice(0, 10)
          : new Date().toISOString().slice(0, 10),
      });

      setGeneratedId(savedComplaint.complaintId || savedComplaint._id || savedComplaint.id);
      setSuccess('Complaint submitted successfully. Our team will review it soon.');
      setIsError(false);
      setName('');
      setEmail('');
      setDescription('');
      setLocation('');
      setAttachmentName('');

      // Reset the file input
      const fileInput = document.querySelector('input[type="file"]');
      if (fileInput) fileInput.value = '';
    } catch (error) {
      console.error(error);
      setSuccess(error.message || 'Failed to submit complaint. Please try again.');
      setIsError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="page-screen form-screen">
      <div className="glass-card form-card">
        <div className="card-header">
          <div>
            <p className="eyebrow">New complaint</p>
            <h1>Report an issue</h1>
          </div>
          <p className="subtext">Submit your grievance with optional photo upload and get real-time status tracking.</p>
        </div>

        {success && (
          <div className={`alert-box ${isError ? 'error-box' : 'success-box'}`}>
            <p>{success}</p>
            {!isError && generatedId && (
              <div style={{ display: 'flex', gap: '8px', marginTop: '15px' }}>
                <input
                  type="text"
                  value={generatedId}
                  readOnly
                  style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid rgba(0,0,0,0.1)', background: 'rgba(255,255,255,0.7)', fontSize: '16px', fontWeight: 'bold', color: '#333' }}
                />
                <button
                  type="button"
                  onClick={() => navigator.clipboard.writeText(generatedId)}
                  style={{ padding: '10px 15px', borderRadius: '8px', border: 'none', background: '#333', color: '#fff', cursor: 'pointer', fontWeight: '500', fontSize: '14px' }}
                >
                  Copy
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const el = document.createElement("a");
                    const file = new Blob([`Complaint ID: ${generatedId}\nSave this ID safely to track your complaint status on the Smart City Portal.`], {type: 'text/plain'});
                    el.href = URL.createObjectURL(file);
                    el.download = `Complaint_${generatedId}.txt`;
                    document.body.appendChild(el);
                    el.click();
                    document.body.removeChild(el);
                  }}
                  style={{ padding: '10px 15px', borderRadius: '8px', border: 'none', background: '#2563eb', color: '#fff', cursor: 'pointer', fontWeight: '500', fontSize: '14px' }}
                >
                  Save
                </button>
              </div>
            )}
          </div>
        )}

        <form className="form-form" onSubmit={handleSubmit}>
          <label className="field-group">
            <span className="field-icon">👤</span>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
            />
          </label>

          <label className="field-group">
            <span className="field-icon">✉️</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
            />
          </label>

          <div className="field-group" style={{ overflow: 'visible' }}>
            <span className="field-icon">📌</span>
            <div style={{ flex: 1 }}>
              <CustomDropdown 
                options={complaintTypes.map(t => ({ value: t, label: t }))}
                value={type}
                onChange={(val) => setType(val)}
                placeholder="Select complaint type"
                showSearch={false}
              />
            </div>
          </div>

          <label className="field-group">
            <span className="field-icon">📝</span>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the issue in detail"
            />
          </label>

          <label className="field-group file-group">
            <span className="field-icon">📷</span>
            <input type="file" accept="image/*" onChange={handleFileChange} />
            {attachmentName && <span className="file-name">{attachmentName}</span>}
          </label>

          <label className="field-group">
            <span className="field-icon">📍</span>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Location (street, sector, landmark)"
            />
          </label>

          <button type="submit" className="gradient-button" disabled={isSubmitting}>
            {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
          </button>
        </form>
      </div>
    </main>
  );
}

export default ComplaintForm;
