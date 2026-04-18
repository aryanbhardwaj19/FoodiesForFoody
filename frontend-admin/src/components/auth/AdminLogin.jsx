import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { isAdminAuthenticated, loginAdmin, setAdminSession } from '../../services/AuthService';
import { assets } from '../../assets/assets';

function AdminLogin() {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  React.useEffect(() => {
    if (isAdminAuthenticated()) {
      navigate('/list', { replace: true });
    }
  }, [navigate]);

  const onChange = (event) => {
    const { name, value } = event.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    try {
      setIsSubmitting(true);
      const authResponse = await loginAdmin(credentials.email, credentials.password);
      setAdminSession(authResponse);
      toast.success('Logged in successfully');
      navigate('/list', { replace: true });
    } catch (error) {
      console.error('Admin login failed', error);
      toast.error('Invalid admin credentials');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="admin-content" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center' }}>
      <div className="card-modern" style={{ width: '100%', maxWidth: '420px' }}>
        <div className="card-modern-body">
          <div style={{ textAlign: 'center', marginBottom: '20px' }}>
            <img src={assets.logo} alt="Foodies logo" style={{ width: '48px', height: '48px', margin: '0 auto 10px' }} />
            <h1 className="page-title" style={{ fontSize: '24px' }}>Admin Login</h1>
            <p className="page-subtitle">Sign in to manage the dashboard</p>
          </div>

          <form onSubmit={onSubmit}>
            <div className="form-group-modern floating-field">
              <input
                type="email"
                id="admin-email"
                name="email"
                value={credentials.email}
                onChange={onChange}
                className="form-input-modern floating-input"
                placeholder=" "
                required
              />
              <label htmlFor="admin-email">Email</label>
            </div>

            <div className="form-group-modern floating-field">
              <input
                type="password"
                id="admin-password"
                name="password"
                value={credentials.password}
                onChange={onChange}
                className="form-input-modern floating-input"
                placeholder=" "
                required
              />
              <label htmlFor="admin-password">Password</label>
            </div>

            <button type="submit" className="btn-modern btn-primary-modern" disabled={isSubmitting} style={{ width: '100%' }}>
              {isSubmitting ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
