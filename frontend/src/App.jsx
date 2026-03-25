import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Login from './pages/Login';
import EmailComposer from './pages/EmailComposer';
import BulkUpload from './pages/BulkUpload';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-layout">
        <Navigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/email" element={<EmailComposer />} />
            <Route path="/upload" element={<BulkUpload />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
