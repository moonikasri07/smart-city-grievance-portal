const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

export async function submitComplaint({ name, email, type, description, location, image, status = 'Pending' }) {
  const response = await fetch(`${API_BASE}/complaints`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ name, email, type, description, location, image, status }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Failed to submit complaint');
  }

  return data.complaint;
}

export async function getComplaints() {
  const response = await fetch(`${API_BASE}/complaints`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch complaints');
  }

  return data.complaints;
}

export async function getComplaintById(id) {
  const response = await fetch(`${API_BASE}/complaints/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Failed to fetch complaint');
  }

  return data.complaint;
}

export async function updateComplaintStatus(id, status) {
  const response = await fetch(`${API_BASE}/complaints/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ status }),
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Failed to update complaint');
  }

  return data.complaint;
}
