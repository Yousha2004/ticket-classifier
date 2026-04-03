const { analyzeTicket } = require('../src/utils/analyzer');

describe('Local AI Analyzer Logic', () => {
  it('should correctly classify Billing with P3 Priority', () => {
    const result = analyzeTicket('I have a question about my latest invoice and need a refund.');
    expect(result.category).toBe('Billing');
    expect(result.priority).toBe('P3'); 
    expect(result.urgency_keywords.length).toBe(0);
    expect(result.confidence_score).toBeGreaterThan(50);
  });

  it('should detect Urgency and upgrade to P1 technical', () => {
    const result = analyzeTicket('the server is down immediately, please help error');
    expect(result.category).toBe('Technical');
    expect(result.priority).toBe('P1');
    expect(result.urgency_keywords).toContain('down');
    expect(result.urgency_keywords).toContain('immediately');
    expect(result.confidence_score).toBeGreaterThan(50);
  });

  it('should invoke Custom Twist for Security threats and assign P0', () => {
    const result = analyzeTicket('My account seems to have been hacked, I noticed unauthorized login.');
    expect(['Account', 'Technical']).toContain(result.category); 
    expect(result.priority).toBe('P0');
    expect(result.signals).toContain('hacked');
    expect(result.signals).toContain('unauthorized');
    expect(result.confidence_score).toBeGreaterThan(70); 
  });
});
