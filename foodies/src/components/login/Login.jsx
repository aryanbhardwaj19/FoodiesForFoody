import React from 'react';
import './Login.css';
import { assets } from '../../assets/assets';
import { useNavigate } from 'react-router-dom';
import { loginUser, setUserSession } from '../../service/AuthService';
import { toast } from 'react-toastify';

const Login = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = React.useState({ email: '', password: '' });
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const onChange = (event) => {
    const { name, value } = event.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    try {
      setIsSubmitting(true);
      const authData = await loginUser(credentials);
      setUserSession(authData);
      window.dispatchEvent(new Event('storage'));
      toast.success('Login successful');
      navigate('/', { replace: true });
    } catch (error) {
      console.error('Login failed', error);
      toast.error('Invalid email or password');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container auth-page">
      <div className="row">
        <div className="col-sm-9 col-md-7 col-lg-5 mx-auto">
          <div className="card border-0 shadow rounded-3 my-5 auth-card">
            <div className="card-body p-4 p-sm-5">
              <div className="auth-brand">
                <img src={assets.logo} alt="Foodies logo" />
                <h5 className="card-title text-center fw-light fs-5 auth-title">Sign In</h5>
              </div>
              <form onSubmit={onSubmit}>
                <div className="form-floating mb-3">
                  <input
                    type="email"
                    className="form-control"
                    id="floatingInput"
                    placeholder="name@example.com"
                    name="email"
                    value={credentials.email}
                    onChange={onChange}
                    required
                  />
                  <label htmlFor="floatingInput">Email address</label>
                </div>

                <div className="form-floating mb-3">
                  <input
                    type="password"
                    className="form-control"
                    id="floatingPassword"
                    placeholder="Password"
                    name="password"
                    value={credentials.password}
                    onChange={onChange}
                    required
                  />
                  <label htmlFor="floatingPassword">Password</label>
                </div>

                <div className="d-grid">
                  <button
                    className="btn btn-primary btn-login text-uppercase fw-bold auth-submit-btn"
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Signing in...' : 'Sign in'}
                  </button>
                </div>

                <hr className="my-4" />

                <div className="auth-social-buttons">
                  <button className="btn auth-social-btn" type="button">
                    <i className="bi bi-google"></i> Continue with Google
                  </button>
                  <button className="btn auth-social-btn" type="button">
                    <i className="bi bi-apple"></i> Continue with Apple
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
