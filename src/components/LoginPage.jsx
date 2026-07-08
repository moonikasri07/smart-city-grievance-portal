import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../api/auth';
import CustomDropdown from './CustomDropdown';

function LoginPage({ onLogin }) {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('User');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');

    if (!identifier || !password || !role) {
      setError('Please fill all fields');
      return;
    }
    if (!identifier.includes('@')) {
      setError('Please use a valid email address.');
      return;
    }

    setLoading(true);
    try {
      const data = await loginUser({ email: identifier, password, role: isAdmin ? 'admin' : 'user' });
      const responseRole = data.role || data.user?.role;
      localStorage.setItem('role', responseRole);

      if (responseRole === 'user') {
        const user = data.user || { email: identifier };
        localStorage.setItem('user', JSON.stringify(user));
        if (onLogin) onLogin({ role: 'user', user });
        navigate('/dashboard');
      } else if (responseRole === 'admin') {
        localStorage.removeItem('user');
        if (onLogin) onLogin({ role: 'admin', user: null });
        navigate('/admin');
      } else {
        setError('Unexpected role returned from server.');
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const isAdmin = role === 'Admin';

  return (
    <main className="page-screen auth-screen">
      <div className="glass-card auth-card">
        <div className="card-header">
          <div>
            <p className="eyebrow">Welcome back</p>
            <h1>Login</h1>
          </div>
          <p className="subtext">Choose your role and sign in to access the appropriate portal.</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {error && <div className="alert-box">{error}</div>}

          <div className="field-group" style={{ overflow: 'visible' }}>
            <span className="field-icon">👥</span>
            <div style={{ flex: 1 }}>
              <CustomDropdown
                options={[
                  { value: 'User', label: 'User' },
                  { value: 'Admin', label: 'Admin' }
                ]}
                value={role}
                onChange={(val) => setRole(val)}
                placeholder="Select role"
                showSearch={false}
              />
            </div>
          </div>

          <label className="field-group">
            <span className="field-icon">📧</span>
            <input
              type="text"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder={isAdmin ? 'Admin Email' : 'Email'}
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

          <button type="submit" className="gradient-button" disabled={loading}>
            {loading ? 'Signing in…' : isAdmin ? 'Admin Login' : 'Login'}
          </button>

          <div className="form-foot">
            <a className="text-link" href="#">
              Forgot password?
            </a>
          </div>
        </form>

        <div className="divider">Or continue with</div>

        <div className="social-row">
          <button className="social-button">Google</button>
          <button className="social-button">Apple</button>
        </div>

        <p className="footnote">
          New to the portal? <Link to="/register">Create an account</Link>
        </p>
      </div>
    </main>
  );
}

export default LoginPage;
