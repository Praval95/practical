import React, { useState } from 'react';
import { Send, Paperclip, X } from 'lucide-react';
import './EmailComposer.css';

const EmailComposer = () => {
  const [formData, setFormData] = useState({
    to: '',
    cc: '',
    bcc: '',
    subject: '',
    message: ''
  });
  const [showCc, setShowCc] = useState(false);
  const [showBcc, setShowBcc] = useState(false);
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!formData.to || !formData.subject || !formData.message) {
      setStatus('Please fill in all required fields (To, Subject, Message).');
      return;
    }
    
    // Simulate sending an email
    setStatus('Sending...');
    setTimeout(() => {
      setStatus('Email sent successfully!');
      setFormData({ to: '', cc: '', bcc: '', subject: '', message: '' });
      setTimeout(() => setStatus(''), 3000);
    }, 1500);
  };

  return (
    <div className="page-container">
      <div className="email-composer-header">
        <h1 className="page-title">Compose Email</h1>
        <p className="page-subtitle">Send targeted communications to students and staff.</p>
      </div>

      <div className="card compose-card">
        {status && (
          <div className={`status-banner ${status.includes('sent') ? 'success' : status.includes('Please') ? 'error' : 'info'}`}>
            {status}
          </div>
        )}

        <form onSubmit={handleSend} className="compose-form">
          <div className="form-group recipient-group">
            <div className="recipient-input-wrapper">
              <span className="recipient-label">To:</span>
              <input
                type="text"
                name="to"
                className="compose-input"
                placeholder="recipient@example.com"
                value={formData.to}
                onChange={handleChange}
              />
            </div>
            <div className="recipient-toggles">
              {!showCc && <button type="button" onClick={() => setShowCc(true)}>Cc</button>}
              {!showBcc && <button type="button" onClick={() => setShowBcc(true)}>Bcc</button>}
            </div>
          </div>

          {showCc && (
            <div className="form-group recipient-group animate-slide-down">
              <div className="recipient-input-wrapper">
                <span className="recipient-label">Cc:</span>
                <input
                  type="text"
                  name="cc"
                  className="compose-input"
                  value={formData.cc}
                  onChange={handleChange}
                />
              </div>
              <button type="button" className="remove-btn" onClick={() => { setShowCc(false); setFormData({ ...formData, cc: '' }); }}>
                <X size={16} />
              </button>
            </div>
          )}

          {showBcc && (
            <div className="form-group recipient-group animate-slide-down">
              <div className="recipient-input-wrapper">
                <span className="recipient-label">Bcc:</span>
                <input
                  type="text"
                  name="bcc"
                  className="compose-input"
                  value={formData.bcc}
                  onChange={handleChange}
                />
              </div>
              <button type="button" className="remove-btn" onClick={() => { setShowBcc(false); setFormData({ ...formData, bcc: '' }); }}>
                <X size={16} />
              </button>
            </div>
          )}

          <div className="form-group border-bottom">
            <input
              type="text"
              name="subject"
              className="compose-input subject-input"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
            />
          </div>

          <div className="form-group editor-group">
            <textarea
              name="message"
              className="compose-textarea"
              placeholder="Write your message here..."
              value={formData.message}
              onChange={handleChange}
            ></textarea>
          </div>

          <div className="compose-actions">
            <div className="action-left">
              <button type="button" className="btn-icon" title="Attach file">
                <Paperclip size={20} />
              </button>
            </div>
            <div className="action-right">
              <button type="button" className="btn-secondary" onClick={() => setFormData({ to: '', cc: '', bcc: '', subject: '', message: '' })}>
                Discard
              </button>
              <button type="submit" className="btn-primary btn-send">
                <Send size={18} />
                <span>Send Email</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EmailComposer;
