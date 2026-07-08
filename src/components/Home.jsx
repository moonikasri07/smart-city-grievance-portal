import React from 'react';
import { Link } from 'react-router-dom';

function Home({ user, complaints }) {
  return (
    <main className="page-screen" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Glowing background blobs */}
      <div 
        style={{
          position: 'absolute', 
          top: '5%', 
          left: '10%', 
          width: '40vw', 
          height: '40vw',
          background: 'rgba(124, 58, 237, 0.15)', 
          filter: 'blur(120px)', 
          borderRadius: '50%', 
          zIndex: 0,
          pointerEvents: 'none'
        }}
      ></div>
      <div 
        style={{
          position: 'absolute', 
          bottom: '5%', 
          right: '10%', 
          width: '35vw', 
          height: '35vw',
          background: 'rgba(236, 72, 153, 0.15)', 
          filter: 'blur(120px)', 
          borderRadius: '50%', 
          zIndex: 0,
          pointerEvents: 'none'
        }}
      ></div>

      <div className="glass-card" style={{ 
        maxWidth: '850px', 
        width: '100%', 
        textAlign: 'center', 
        margin: 'auto',
        position: 'relative',
        zIndex: 1,
        padding: '3rem 2rem'
      }}>
        <div className="card-header" style={{ marginBottom: '2.5rem' }}>
          <p className="eyebrow" style={{ fontSize: '1rem', letterSpacing: '0.25em', marginBottom: '1.25rem' }}>
            Smart City Grievance System
          </p>
          <h1 style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', marginBottom: '1.25rem', lineHeight: '1.1' }}>
            WELCOME
          </h1>
          <p className="subtext" style={{ fontSize: '1.15rem', maxWidth: '600px', margin: '0 auto', color: 'var(--text-soft)' }}>
            Report issues, track complaints, and improve your city efficiently.
          </p>
        </div>

        <div style={{ marginBottom: '3.5rem' }}>
          <Link 
            to={user ? "/dashboard" : "/login"} 
            className="gradient-button" 
            style={{ 
              width: 'auto', 
              padding: '1rem 2.5rem', 
              fontSize: '1.1rem',
              display: 'inline-flex'
            }}
          >
            Get Started
          </Link>
        </div>

        <div className="divider">Features</div>

        <div 
          className="card-grid" 
          style={{ 
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
            gap: '1.5rem', 
            marginTop: '2rem' 
          }}
        >
          <div className="overview-card" style={{ padding: '1.75rem 1.25rem', textAlign: 'center', transition: 'transform 0.2s', cursor: 'default' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📝</div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem', color: '#f8fafc' }}>Submit Complaint</h3>
            <p className="subtext" style={{ fontSize: '0.9rem', margin: 0 }}>Easily report civic issues in your area.</p>
          </div>
          
          <div className="overview-card" style={{ padding: '1.75rem 1.25rem', textAlign: 'center', transition: 'transform 0.2s', cursor: 'default' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>🔍</div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem', color: '#f8fafc' }}>Track Complaint</h3>
            <p className="subtext" style={{ fontSize: '0.9rem', margin: 0 }}>Monitor the status of your reported issues.</p>
          </div>
          
          <div className="overview-card" style={{ padding: '1.75rem 1.25rem', textAlign: 'center', transition: 'transform 0.2s', cursor: 'default' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>⚙️</div>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem', color: '#f8fafc' }}>Admin Dashboard</h3>
            <p className="subtext" style={{ fontSize: '0.9rem', margin: 0 }}>Efficient management for authorities.</p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Home;
