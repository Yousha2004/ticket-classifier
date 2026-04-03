const rules = require('../config/rules');

function analyzeTicket(message) {
  const lowerMsg = message.toLowerCase();
  
  // 1. Check for Security Escalation (Custom Twist)
  let isSecurity = false;
  const securityKeywords = [];
  rules.securityTerms.forEach(term => {
    if (lowerMsg.includes(term.toLowerCase())) {
      isSecurity = true;
      securityKeywords.push(term);
    }
  });

  // 2. Classify Category
  let categoryScores = { 'Billing': 0, 'Technical': 0, 'Account': 0, 'Feature Request': 0, 'Other': 0 };
  let totalCategoryMatches = 0;
  
  Object.keys(rules.categories).forEach(cat => {
    rules.categories[cat].forEach(keyword => {
      if (lowerMsg.includes(keyword.toLowerCase())) {
        categoryScores[cat]++;
        totalCategoryMatches++;
      }
    });
  });

  let maxScore = 0;
  let bestCategory = 'Other';
  Object.keys(categoryScores).forEach(cat => {
    if (categoryScores[cat] > maxScore) {
      maxScore = categoryScores[cat];
      bestCategory = cat;
    }
  });
  
  // Custom twist adjustment: If it's a security risk but classified as Billing or Feature Request, pull it back to Account/Technical
  if (isSecurity && (bestCategory === 'Other' || bestCategory === 'Billing' || bestCategory === 'Feature Request')) {
      bestCategory = 'Account'; // Default fallback for security issues
  }

  // 3. Detect Urgency and determine Priority
  let priority = 'P3'; // Default Low
  const urgencyKeywords = [];
  
  rules.urgencyTerms.P1.forEach(term => {
    if (lowerMsg.includes(term.toLowerCase())) {
      urgencyKeywords.push(term);
      priority = 'P1';
    }
  });

  if (priority === 'P3') {
    rules.urgencyTerms.P2.forEach(term => {
      if (lowerMsg.includes(term.toLowerCase())) {
        urgencyKeywords.push(term);
        priority = 'P2';
      }
    });
  }

  // Custom Twist: Override Priority if security risk is found
  if (isSecurity) {
    priority = 'P0';
  }

  // Combine signals
  const allKeywordsFound = [...new Set([...securityKeywords, ...urgencyKeywords])];
  const signals = [...allKeywordsFound];

  // 4. Calculate Confidence Score
  // Base confidence is lower if no matches are found, higher if multiple diverse hits
  let confidenceScore = 0.5; // Default 50%
  if (totalCategoryMatches > 0) confidenceScore += 0.2;
  if (totalCategoryMatches > 2) confidenceScore += 0.1;
  if (isSecurity) confidenceScore += 0.15;
  if (urgencyKeywords.length > 0) confidenceScore += 0.05;
  if (bestCategory === 'Other' && !isSecurity) confidenceScore = 0.3; // Low confidence if "Other"
  
  confidenceScore = Math.min(Math.round(confidenceScore * 100), 100);

  return {
    category: bestCategory,
    priority: priority,
    urgency_keywords: allKeywordsFound,
    confidence_score: confidenceScore, // out of 100
    signals: signals
  };
}

module.exports = { analyzeTicket };
