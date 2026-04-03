const express = require('express');
const cors = require('cors');
const { analyzeTicketController, getTicketsController } = require('./controllers/ticketController');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/tickets/analyze', analyzeTicketController);
app.get('/tickets', getTicketsController);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

module.exports = app;
