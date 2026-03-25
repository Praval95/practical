import React from 'react';
import { NavLink } from 'react-router-dom';
import { Mail, Upload, LogIn } from 'lucide-react';
import './Navigation.css';

const Navigation = () => {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <h2>AppDemo</h2>
        </div>
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
            <LogIn size={20} />
            <span>Login</span>
          </NavLink>
          <NavLink to="/email" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
            <Mail size={20} />
            <span>Email Composer</span>
          </NavLink>
          <NavLink to="/upload" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
            <Upload size={20} />
            <span>Bulk Upload</span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
