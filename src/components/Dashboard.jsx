import React from 'react';
import { Link } from 'react-router-dom';

function Dashboard({ user, complaints }) {
  if (!user) {
    return (
      <main className="dashboard-shell">
        <section className="dashboard-empty-card">
          <span className="eyebrow">Dashboard</span>
          <h2>Dashboard access</h2>
          <p>You need to login or register before using the dashboard.</p>
          <div className="dashboard-empty-actions">
            <Link to="/login" className="primary-btn">
              Login
            </Link>
            <Link to="/register" className="secondary-btn">
              Register
            </Link>
          </div>
        </section>
      </main>
    );
  }

  const total = complaints.length;
  const pending = complaints.filter((item) => item.status === 'Pending').length;
  const resolved = complaints.filter((item) => item.status === 'Resolved').length;
  const progress = complaints.filter((item) => item.status === 'In Progress').length;

  const categoryCounts = complaints.reduce(
    (acc, item) => {
      const key = item.type || 'Other';
      if (acc.hasOwnProperty(key)) {
        acc[key] = acc[key] + 1;
      }
      return acc;
    },
    { Electricity: 0, Water: 0, Road: 0, Garbage: 0, Streetlight: 0 }
  );

  return (
    <main className="dashboard-shell">
      <section className="dashboard-hero-card">
        <div className="dashboard-hero-content">
          <span className="eyebrow">Dashboard</span>
          <h1>Welcome back, {user.name}</h1>
          <p>
            This dashboard gives you a quick overview of complaint statistics and actions you can take
            right away.
          </p>
          <div className="dashboard-hero-actions">
            <Link to="/complaint" className="primary-btn">
              Submit Complaint
            </Link>
            <Link to="/track" className="secondary-btn">
              Track Complaint
            </Link>
          </div>
        </div>
        <div className="dashboard-stats-panel">
          <div className="stats-card">
            <span>Total complaints</span>
            <strong>{total}</strong>
          </div>
          <div className="stats-card stats-warning">
            <span>Pending</span>
            <strong>{pending}</strong>
          </div>
          <div className="stats-card stats-success">
            <span>Resolved</span>
            <strong>{resolved}</strong>
          </div>
          <div className="stats-card stats-info">
            <span>In Progress</span>
            <strong>{progress}</strong>
          </div>
        </div>
      </section>

      <section className="dashboard-section card-surface">
        <div className="section-header">
          <div>
            <span className="eyebrow">Insights</span>
            <h2>Category breakdown</h2>
          </div>
          <p className="section-subtitle">
            A quick look at complaint categories and the volume for each service area.
          </p>
        </div>

        <div className="category-grid">
          {Object.entries(categoryCounts).map(([label, count]) => (
            <div key={label} className="category-item">
              <div className="category-meta">
                <span>{label}</span>
                <strong>{count}</strong>
              </div>
              <div className="category-bar">
                <div className="category-progress" style={{ width: `${Math.min(100, count * 16)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
