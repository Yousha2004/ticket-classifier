const ticketService = require('../services/ticketService');

async function analyzeTicketController(req, res) {
  try {
    const { message } = req.body;
    if (!message || message.trim() === '') {
      return res.status(400).json({ error: 'Message is required' });
    }

    const result = await ticketService.processTicket(message);
    res.status(201).json(result);
  } catch (error) {
    console.error('Error analyzing ticket:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

async function getTicketsController(req, res) {
  try {
    const tickets = await ticketService.getAllTickets();
    res.status(200).json(tickets);
  } catch (error) {
    console.error('Error fetching tickets:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}

module.exports = {
  analyzeTicketController,
  getTicketsController
};
