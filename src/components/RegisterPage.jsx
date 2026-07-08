import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../api/auth';
import CustomDropdown from './CustomDropdown';

function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!username || !email || !password || !confirmPassword) {
      setError('Fill in all fields before signing up.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please use a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must have at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      await registerUser({ username, email, password, role });
      setError('Registration successful! Redirecting to login...');
      navigate('/login');
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-screen auth-screen">
      <div className="glass-card auth-card">
        <div className="card-header">
          <div>
            <p className="eyebrow">Get started</p>
            <h1>Register</h1>
          </div>
          <p className="subtext">Create your account to submit requests and follow issue progress instantly.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div className="alert-box">{error}</div>}

          <label className="field-group">
            <span className="field-icon">👤</span>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Username"
            />
          </label>

          <label className="field-group">
            <span className="field-icon">📧</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
            />
          </label>

          <label className="field-group">
            <span className="field-icon">🔒</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
            />
          </label>

          <label className="field-group">
            <span className="field-icon">✅</span>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="Confirm password"
            />
          </label>

          <div className="field-group" style={{ overflow: 'visible' }}>
            <span className="field-icon">🔧</span>
            <div style={{ flex: 1 }}>
              <CustomDropdown
                options={[
                  { value: 'user', label: 'User' },
                  { value: 'admin', label: 'Admin' }
                ]}
                value={role}
                onChange={(val) => setRole(val)}
                placeholder="Select role"
                showSearch={false}
              />
            </div>
          </div>

          <button type="submit" className="gradient-button" disabled={loading}>
            {loading ? 'Creating account…' : 'Sign Up'}
          </button>
        </form>

        <div className="divider">Or sign up with</div>

        <div className="social-row">
          <button className="social-button">Google</button>
          <button className="social-button">Apple</button>
        </div>

        <p className="footnote">
          Already have an account? <Link to="/login">Login now</Link>
        </p>
      </div>
    </main>
  );
}

export default RegisterPage;
