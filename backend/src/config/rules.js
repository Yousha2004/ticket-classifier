module.exports = {
  categories: {
    Billing: ['bill', 'invoice', 'charge', 'payment', 'refund', 'subscription', 'credit card'],
    Technical: ['error', 'bug', 'crash', 'broken', 'not working', 'down', 'fail', 'login', 'timeout', 'latency'],
    Account: ['password', 'email', 'profile', 'settings', 'two-factor', '2fa', 'verification', 'locked'],
    'Feature Request': ['add', 'new feature', 'could you', 'would be nice', 'improvement', 'missing feature'],
  },
  urgencyTerms: {
    P1: ['urgent', 'asap', 'immediately', 'down', 'critical', 'blocker', 'emergency'],
    P2: ['wait', 'pending', 'soon', 'important', 'need help', 'issue'],
  },
  // Custom Twist Feature: Security escalation bypasses standard prioritization
  securityTerms: ['hacked', 'breach', 'vulnerability', 'stolen', 'phishing', 'exploit', 'unauthorized', 'malware'],
};
