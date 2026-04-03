const { analyzeTicket } = require('../utils/analyzer');
const db = require('../models/db');

function saveTicket(ticketData) {
  return new Promise((resolve, reject) => {
    const { message, category, priority, urgency_keywords, confidence_score, signals } = ticketData;
    
    db.run(
      `INSERT INTO tickets (message, category, priority, urgency_keywords, confidence_score, signals) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        message, 
        category, 
        priority, 
        JSON.stringify(urgency_keywords), 
        confidence_score,
        JSON.stringify(signals)
      ],
      function (err) {
        if (err) {
          reject(err);
        } else {
          resolve({ id: this.lastID, ...ticketData });
        }
      }
    );
  });
}

function getAllTickets() {
  return new Promise((resolve, reject) => {
    db.all(`SELECT * FROM tickets ORDER BY created_at DESC LIMIT 100`, [], (err, rows) => {
      if (err) {
        reject(err);
      } else {
        const parsedRows = rows.map(row => ({
          ...row,
          urgency_keywords: JSON.parse(row.urgency_keywords || '[]'),
          signals: JSON.parse(row.signals || '[]')
        }));
        resolve(parsedRows);
      }
    });
  });
}

function processTicket(message) {
  const analysisResult = analyzeTicket(message);
  return saveTicket({
    message,
    ...analysisResult
  });
}

module.exports = {
  processTicket,
  getAllTickets
};
