import { useState } from 'react';
import { getComplaintById } from '../api/complaints';
import StatusBadge from './StatusBadge';

function TrackComplaint({ complaints }) {
  const [complaintId, setComplaintId] = useState('');
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const normalizedId = complaintId.trim();
    if (!normalizedId) {
      setResult({ error: 'Enter a complaint ID to view status.' });
      return;
    }

    // First try to find in local state (for mock data with GRV-xxx IDs)
    const found = complaints.find(
      (item) => (item.id || item._id) === normalizedId || (item.id || item._id) === normalizedId.toUpperCase()
    );
    if (found) {
      setResult({
        id: found.id || found._id,
        status: found.status,
        type: found.type,
        name: found.name,
        location: found.location || 'Not specified',
        description: found.description,
        createdAt: found.createdAt
          ? (typeof found.createdAt === 'string' && found.createdAt.length === 10
              ? found.createdAt
              : new Date(found.createdAt).toISOString().slice(0, 10))
          : 'Unknown',
        timeline: [
          { status: 'Submitted', note: 'Complaint registered in the system', date: found.createdAt ? (typeof found.createdAt === 'string' && found.createdAt.length === 10 ? found.createdAt : new Date(found.createdAt).toISOString().slice(0, 10)) : 'Unknown' },
          { status: found.status, note: `Current status: ${found.status}`, date: new Date().toISOString().slice(0, 10) },
        ],
      });
      return;
    }

    // If not found locally, try fetching from backend by MongoDB _id
    setIsLoading(true);
    try {
      const complaint = await getComplaintById(normalizedId);
      setResult({
        id: complaint._id,
        status: complaint.status,
        type: complaint.type,
        name: complaint.name,
        location: complaint.location || 'Not specified',
        description: complaint.description,
        createdAt: complaint.createdAt
          ? new Date(complaint.createdAt).toISOString().slice(0, 10)
          : 'Unknown',
        timeline: [
          { status: 'Submitted', note: 'Complaint registered in the system', date: complaint.createdAt ? new Date(complaint.createdAt).toISOString().slice(0, 10) : 'Unknown' },
          { status: complaint.status, note: `Current status: ${complaint.status}`, date: complaint.updatedAt ? new Date(complaint.updatedAt).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10) },
        ],
      });
    } catch (error) {
      console.error(error);
      setResult({ error: 'Complaint not found. Please check the ID and try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="page-screen auth-screen">
      <div className="glass-card auth-card track-card">
        <div className="card-header">
          <div>
            <p className="eyebrow">Track request</p>
            <h1>Track Complaint</h1>
          </div>
          <p className="subtext">Enter your complaint ID to see the current status and next step.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="field-group">
            <span className="field-icon">📝</span>
            <input
              type="text"
              value={complaintId}
              onChange={(e) => setComplaintId(e.target.value)}
              placeholder="Complaint ID (e.g. GRV-001 or MongoDB ID)"
            />
          </label>

          <button type="submit" className="gradient-button" disabled={isLoading}>
            {isLoading ? 'Searching...' : 'Check Status'}
          </button>
        </form>

        {result && result.error && <div className="alert-box">{result.error}</div>}

        {result && !result.error && (
          <div className="track-result-card">
            <div className="track-result-header">
              <div>
                <p className="eyebrow">Issue ID</p>
                <h2>{result.id}</h2>
                <p className="track-meta">{result.location} · {result.type}</p>
              </div>
              <StatusBadge status={result.status} />
            </div>

            <p className="track-description">{result.description}</p>
            <div className="track-meta-row">
              <span>Filed on {result.createdAt}</span>
            </div>

            <div className="status-timeline">
              {result.timeline.map((item, index) => (
                <div key={index} className="timeline-item">
                  <p className="timeline-label">{item.status}</p>
                  <p>{item.note}</p>
                  <small>{item.date}</small>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default TrackComplaint;
