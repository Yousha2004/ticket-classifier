import React from 'react';

const TicketList = ({ tickets }) => {
  if (!tickets || tickets.length === 0) {
    return (
      <div className="glass-panel">
        <h2 style={{ marginTop: 0 }}>Recent Tickets</h2>
        <div className="empty-state">No tickets analyzed yet.</div>
      </div>
    );
  }

  return (
    <div className="glass-panel" style={{ height: '100%', maxHeight: 'calc(100vh - 8rem)', overflowY: 'auto' }}>
      <h2 style={{ marginTop: 0, position: 'sticky', top: 0, background: 'var(--panel-bg)', paddingBottom: '1rem', zIndex: 10, backdropFilter: 'blur(10px)' }}>Recent Tickets</h2>
      
      <div className="ticket-list">
        {tickets.map(ticket => (
          <div key={ticket.id} className="ticket-item">
            <div className="ticket-meta">
              <div>
                <span className={`badge priority-${ticket.priority}`}>{ticket.priority}</span>
                <span className={`badge category-${ticket.category.replace(' ', '\\ ')}`}>{ticket.category}</span>
              </div>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                {new Date(ticket.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            <div className="ticket-msg">
              {ticket.message.length > 100 ? `${ticket.message.substring(0, 100)}...` : ticket.message}
            </div>
            {ticket.signals && ticket.signals.length > 0 && (
              <div>
                {ticket.signals.slice(0, 3).map(s => <span key={s} className="pill" style={{ fontSize: '0.7rem' }}>{s}</span>)}
                {ticket.signals.length > 3 && <span className="pill" style={{ fontSize: '0.7rem' }}>+{ticket.signals.length - 3}</span>}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TicketList;
