import React, { useState } from 'react';

const TicketSubmission = ({ onAnalyze, isLoading }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAnalyze(text);
    setText('');
  };

  return (
    <div className="glass-panel" style={{ marginBottom: '2rem' }}>
      <h2 style={{ marginTop: 0, fontSize: '1.25rem' }}>Submit New Ticket</h2>
      <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
        Paste a customer support message below to analyze its priority and category automatically.
      </p>
      <form onSubmit={handleSubmit}>
        <textarea
          className="ticket-input"
          placeholder="e.g. My account was hacked and I can't login! This is an emergency!"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" className="submit-btn" disabled={isLoading || !text.trim()}>
          {isLoading ? 'Analyzing...' : 'Analyze Ticket'}
        </button>
      </form>
    </div>
  );
};

export default TicketSubmission;
