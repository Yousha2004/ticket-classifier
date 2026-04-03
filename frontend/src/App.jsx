import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TicketSubmission from './components/TicketSubmission';
import TicketResult from './components/TicketResult';
import TicketList from './components/TicketList';

const API_URL = 'http://localhost:3001/tickets';

function App() {
  const [tickets, setTickets] = useState([]);
  const [latestResult, setLatestResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchTickets = async () => {
    try {
      const res = await axios.get(API_URL);
      setTickets(res.data);
    } catch (err) {
      console.error('Error fetching tickets:', err);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleAnalyze = async (message) => {
    setLoading(true);
    setLatestResult(null);
    try {
      const res = await axios.post(`${API_URL}/analyze`, { message });
      setLatestResult(res.data);
      fetchTickets();
    } catch (err) {
      console.error('Error analyzing ticket:', err);
      alert('Failed to analyze ticket. Make sure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1 className="title">AI Ticket Triage</h1>
      <div className="grid-layout">
        <div className="left-col">
          <TicketSubmission onAnalyze={handleAnalyze} isLoading={loading} />
          {latestResult && <TicketResult result={latestResult} />}
        </div>
        <div className="right-col">
          <TicketList tickets={tickets} />
        </div>
      </div>
    </div>
  );
}

export default App;
