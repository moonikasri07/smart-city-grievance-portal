import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const e = React.createElement;

function AdminLoginPage({ onAdminLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const validAdmin = { username: 'admin', password: 'Admin@123' };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    if (!username || !password) {
      setError('Please enter both username and password.');
      return;
    }

    if (
      username.trim() !== validAdmin.username ||
      password !== validAdmin.password
    ) {
      setError('Invalid admin credentials');
      return;
    }

    onAdminLogin({ name: 'Admin Officer', email: 'admin@smartcity.gov' });
    navigate('/admin/dashboard');
  };

  return e(
    'main',
    { className: 'page-shell' },
    e(
      'section',
      { className: 'login-card' },
      e('h2', null, 'Admin Login'),
      e('p', null, 'Use this section to view and manage all complaints for city services.'),
      error && e('div', { className: 'alert-box' }, error),
      e(
        'form',
        { className: 'auth-grid', onSubmit: handleSubmit },
        e(
          'div',
          { className: 'input-group input-with-icon' },
          e('label', { htmlFor: 'admin-username' }, 'Admin username'),
          e('span', { className: 'input-icon' }, '👤'),
          e('input', {
            id: 'admin-username',
            value: username,
            onChange: (e) => setUsername(e.target.value),
            placeholder: 'admin',
            required: true,
          })
        ),
        e(
          'div',
          { className: 'input-group input-with-icon' },
          e('label', { htmlFor: 'admin-password' }, 'Password'),
          e('span', { className: 'input-icon' }, '🔒'),
          e('input', {
            id: 'admin-password',
            type: 'password',
            value: password,
            onChange: (e) => setPassword(e.target.value),
            placeholder: 'Enter admin password',
            required: true,
          })
        ),
        e('button', { type: 'submit', className: 'primary-btn' }, 'Login as Admin')
      )
    )
  );
}

export default AdminLoginPage;
