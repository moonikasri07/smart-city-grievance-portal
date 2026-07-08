import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import Dashboard from './components/Dashboard.jsx';
import AdminDashboard from './components/AdminDashboard';
import Home from './components/Home';
import ComplaintForm from './components/ComplaintForm';
import TrackComplaint from './components/TrackComplaint';
import { initialComplaints } from './data/mockComplaints';
import { getComplaints, updateComplaintStatus as apiUpdateStatus } from './api/complaints';

function App() {
  const [role, setRole] = useState(() => localStorage.getItem('role'));
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('user');
    return storedUser ? JSON.parse(storedUser) : null;
  });
  const [complaints, setComplaints] = useState(initialComplaints);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (role) {
      localStorage.setItem('role', role);
    } else {
      localStorage.removeItem('role');
    }
  }, [role]);

  useEffect(() => {
    const loadComplaints = async () => {
      setIsLoading(true);
      try {
        const fetchedComplaints = await getComplaints();
        if (Array.isArray(fetchedComplaints) && fetchedComplaints.length > 0) {
          // Normalize MongoDB _id to id for frontend usage
          const normalized = fetchedComplaints.map((c) => ({
            ...c,
            id: c._id || c.id,
            title: c.title || `${c.type} issue reported by ${c.name}`,
            location: c.location || 'Not specified',
            createdAt: c.createdAt
              ? new Date(c.createdAt).toISOString().slice(0, 10)
              : 'Unknown',
          }));
          setComplaints(normalized);
        }
      } catch (error) {
        console.error('Failed to load complaints from backend:', error);
        // Keep using mock data as fallback
      } finally {
        setIsLoading(false);
      }
    };

    loadComplaints();
  }, []);

  const handleLogin = (loginData) => {
    setRole(loginData.role);

    if (loginData.role === 'user' && loginData.user) {
      setUser(loginData.user);
      localStorage.setItem('user', JSON.stringify(loginData.user));
    } else {
      setUser(null);
      localStorage.removeItem('user');
    }
  };

  const handleLogout = () => {
    setRole(null);
    setUser(null);
    localStorage.removeItem('role');
    localStorage.removeItem('user');
  };

  const addComplaint = (complaint) => {
    setComplaints((current) => [complaint, ...current]);
  };

  const updateComplaintStatus = async (id, status) => {
    // Optimistically update locally
    setComplaints((current) =>
      current.map((complaint) =>
        (complaint.id === id || complaint._id === id) ? { ...complaint, status } : complaint
      )
    );

    // Persist to backend
    try {
      await apiUpdateStatus(id, status);
    } catch (error) {
      console.error('Failed to update complaint status on server:', error);
    }
  };

  return (
    <Router>
      <Header role={role} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Home user={user} complaints={complaints} />} />
        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/dashboard"
          element={
            role === 'user' ? (
              <Dashboard user={user} complaints={complaints} />
            ) : (
              <Navigate to={role === 'admin' ? '/admin' : '/login'} replace />
            )
          }
        />
        <Route
          path="/admin"
          element={
            role === 'admin' ? (
              <AdminDashboard complaints={complaints} updateComplaintStatus={updateComplaintStatus} />
            ) : (
              <Navigate to={role === 'user' ? '/dashboard' : '/login'} replace />
            )
          }
        />
        <Route path="/admin-dashboard" element={<Navigate to="/admin" replace />} />
        <Route path="/complaint" element={<ComplaintForm addComplaint={addComplaint} />} />
        <Route path="/track" element={<TrackComplaint complaints={complaints} />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
