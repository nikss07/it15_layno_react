import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate(); 

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    
    if (formData.email && formData.password) {
      console.log("Login successful! Redirecting...");
      navigate('/dashboard'); 
    } else {
      alert("Please enter your credentials.");
    }
  };

  return (
    <div className="login-page">
      <div className="shape"></div>
      <div className="shape"></div>

      <div className="glass-card">
        <form onSubmit={handleSubmit} className="login-form">
          <h3>Welcome Back</h3>
          <p className="subtitle">Please enter your details to sign in.</p>

          <div className="input-field">
            <label>Email</label>
            <input 
              type="email" 
              name="email" 
              placeholder="Email or Username" 
              value={formData.email}
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="input-field">
            <label>Password</label>
            <input 
              type="password" 
              name="password" 
              placeholder="Password" 
              value={formData.password}
              onChange={handleChange} 
              required 
            />
          </div>

          <div className="form-options">
            <label className="checkbox-container">
              <input type="checkbox" />
              <span className="checkmark"></span>
              Remember me
            </label>
            <a href="#forgot" className="forgot-link">Forgot password?</a>
          </div>

          <button type="submit" className="submit-btn">Log In</button>

          <div className="divider">
            <span>OR</span>
          </div>

          <button type="button" className="google-btn">
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="G" />
            Sign in with Google
          </button>

          <p className="signup-text">
            Don't have an account? <a href="#signup">Sign up for free</a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;