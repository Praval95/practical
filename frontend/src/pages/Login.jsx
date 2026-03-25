import React, { useState, useEffect } from 'react';
import { LogIn, RefreshCw, AlertCircle } from 'lucide-react';
import './Login.css';

const Login = () => {
  const [formData, setFormData] = useState({ username: '', password: '', captcha: '' });
  const [captchaText, setCaptchaText] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const generateCaptcha = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaText(result);
  };

  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.captcha !== captchaText) {
      setError('Invalid captcha. Please try again.');
      generateCaptcha();
      setFormData({ ...formData, captcha: '' });
      return;
    }
    setError('');
    // Simulate login
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="page-container login-container">
      <div className="card login-card">
        <div className="login-header">
          <div className="login-icon">
            <LogIn size={28} color="white" />
          </div>
          <h2>Welcome Back</h2>
          <p>Please enter your details to sign in.</p>
        </div>

        {error && (
          <div className="alert-error">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}
        
        {success && (
          <div className="alert-success">
            <span>Login successful!</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Username</label>
            <input
              type="text"
              name="username"
              className="input-field"
              placeholder="Enter your username"
              value={formData.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className="input-field"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label className="form-label">Captcha</label>
            <div className="captcha-container">
              <div className="captcha-display" onCopy={(e) => e.preventDefault()}>
                {captchaText}
              </div>
              <button 
                type="button" 
                className="captcha-refresh"
                onClick={generateCaptcha}
                title="Refresh Captcha"
              >
                <RefreshCw size={20} />
              </button>
            </div>
            <input
              type="text"
              name="captcha"
              className="input-field"
              placeholder="Enter captcha text"
              value={formData.captcha}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="btn-primary w-full mt-4">
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
