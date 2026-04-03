import React from 'react';

const TicketResult = ({ result }) => {
  return (
    <div className="glass-panel" style={{ animation: 'fadeIn 0.5s ease' }}>
      <h2 style={{ marginTop: 0, fontSize: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <span>Analysis Result</span>
        {result.priority === 'P0' && <span title="Security Override Activated">⚠️</span>}
      </h2>
      
      <div style={{ marginBottom: '1rem' }}>
        <span className={`badge priority-${result.priority}`}>{result.priority} Priority</span>
        <span className={`badge category-${result.category.replace(' ', '\\ ')}`}>{result.category}</span>
        <span className="badge" style={{ background: 'rgba(255,255,255,0.1)' }}>
          {result.confidence_score}% Match
        </span>
      </div>

      {result.signals && result.signals.length > 0 && (
        <div style={{ marginTop: '1rem' }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '0 0 0.5rem 0' }}>Keywords Detected:</p>
          <div>
            {result.signals.map(keyword => (
              <span key={keyword} className="pill">{keyword}</span>
            ))}
          </div>
        </div>
      )}
      
      {result.priority === 'P0' && (
        <div style={{ marginTop: '1rem', padding: '0.75rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
          <strong>Critical Escalation:</strong> Security threat terms detected. Ticket fast-tracked to P0.
        </div>
      )}
    </div>
  );
};

export default TicketResult;
