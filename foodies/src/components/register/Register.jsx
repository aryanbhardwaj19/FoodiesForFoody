import React from 'react';
import './Register.css';
import { assets } from '../../assets/assets';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../../service/AuthService';
import { toast } from 'react-toastify';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    password: '',
  });
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const onChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    try {
      setIsSubmitting(true);
      await registerUser(formData);
      toast.success('Account created successfully');
      navigate('/login', { replace: true });
    } catch (error) {
      console.error('Registration failed', error);
      toast.error('Unable to register with provided details');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <div className="container auth-page">
        <div className="row">
          <div className="col-sm-9 col-md-7 col-lg-5 mx-auto">
            <div className="card border-0 shadow rounded-3 my-5 auth-card">
              <div className="card-body p-4 p-sm-5">
                <div className="auth-brand">
                  <img src={assets.logo} alt="Foodies logo" />
                  <h5 className="card-title text-center fw-light fs-5 auth-title">Register</h5>
                </div>
                <form onSubmit={onSubmit}>
                  <div className="form-floating mb-3">
                    <input
                      type="text"
                      className="form-control"
                      id="fullName"
                      placeholder="Full Name"
                      name="name"
                      value={formData.name}
                      onChange={onChange}
                      required
                    />
                    <label htmlFor="fullName">Full Name</label>
                  </div>
                  <div className="form-floating mb-3">
                    <input
                      type="email"
                      className="form-control"
                      id="email"
                      placeholder="name@example.com"
                      name="email"
                      value={formData.email}
                      onChange={onChange}
                      required
                    />
                    <label htmlFor="email">Email address</label>
                  </div>
                  <div className="form-floating mb-3">
                    <input
                      type="password"
                      className="form-control"
                      id="password"
                      placeholder="Password"
                      name="password"
                      value={formData.password}
                      onChange={onChange}
                      required
                    />
                    <label htmlFor="password">Password</label>
                  </div>
                  <div className="d-grid mb-3">
                    <button
                      className="btn btn-primary btn-login text-uppercase fw-bold auth-submit-btn"
                      type="submit"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? 'Creating account...' : 'Create account'}
                    </button>
                  </div>
                  <div className="d-grid">
                    <button
                      className="btn btn-danger btn-login text-uppercase fw-bold auth-reset-btn"
                      type="reset"
                    >
                      RESET
                    </button>
                  </div>

                  <hr className="my-4" />
                  <div className="auth-social-buttons mb-3">
                    <button className="btn auth-social-btn" type="button">
                      <i className="bi bi-google"></i> Continue with Google
                    </button>
                    <button className="btn auth-social-btn" type="button">
                      <i className="bi bi-apple"></i> Continue with Apple
                    </button>
                  </div>
                  <p className="text-center">
                    Already have an account? <Link to="/login">Sign In</Link>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
