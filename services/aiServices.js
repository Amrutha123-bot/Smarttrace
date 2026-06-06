const db = require('../config/db')
const { FIX_SUGGESTIONS, SMART_FALLBACKS } = require('../utils/constants')
const logger = require('../config/logger')

async function getAIDiagnosis(requestId, results) {
  const failures = results.filter(r => r.status === 'FAILED');
  if (failures.length === 0) return null;

  const prompt = `You are a senior DevOps engineer analyzing a microservice failure.
Request ID: ${requestId}
Service execution results:
${results.map(r =>
    `- ${r.service}: ${r.status}${r.errorType ? ` (error: ${r.errorType})` : ''} | duration: ${r.duration}ms`
  ).join('\n')}
Failed services: ${failures.map(f => `${f.service} (${f.errorType})`).join(', ')}
Give a SHORT diagnosis in exactly this JSON format (no extra text):
{
  "rootCause": "one sentence explaining what went wrong",
  "impact": "one sentence on business/user impact",
  "priority": "HIGH or MEDIUM or LOW",
  "fix": "one concrete actionable fix step",
  "preventionTip": "one sentence on how to prevent this in future"
}`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-haiku-20240307',
        max_tokens: 300,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    const data = await response.json();
    // if (!data.content?.[0]?.text) throw new Error('Invalid API response');
    if (data.error) {
      throw new Error(data.error.message || 'AI API error');
    }

    if (!data.content?.[0]?.text) {
      throw new Error('Unexpected AI response format');
    }
const parsed = JSON.parse(data.content[0].text.trim());

await db.query(`
  INSERT INTO ai_diagnoses (request_id, diagnosis, timestamp)
  VALUES ($1, $2, $3)
`, [
  requestId,
  JSON.stringify(parsed),
  new Date()
]);

return parsed;

  } catch (err) {
    logger.error('AI diagnosis failed:', err.message);
    const errorType = failures[0]?.errorType || 'CRASH';
    return SMART_FALLBACKS[errorType] || {
      rootCause: "An unexpected failure occurred.",
      impact: "Request could not be completed.",
      priority: "MEDIUM",
      fix: FIX_SUGGESTIONS[errorType] || FIX_SUGGESTIONS.UNKNOWN,
      preventionTip: "Add monitoring and alerting."
    };
  }
}

async function explainError(error, techStack) {
  const prompt = `You are a senior developer helping a junior debug an error.
Error message: ${error}
Tech stack: ${techStack || 'Node.js / React'}
Explain this in exactly this JSON format (no extra text):
{
  "plainEnglish": "explain what this error means in simple words",
  "rootCause": "what actually caused this",
  "fix": "exact steps to fix it",
  "preventionTip": "how to prevent this error in future",
  "severity": "LOW or MEDIUM or HIGH or CRITICAL"
}`;

  try {
    const aiRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-3-haiku-20240307',
        max_tokens: 400,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    const data = await aiRes.json();
    if (!data.content?.[0]?.text) throw new Error('No response');
    const parsed = JSON.parse(data.content[0].text.trim());
    return parsed;

  } catch {
    return {
      plainEnglish: "Could not reach AI engine — check your API key.",
      rootCause: error.includes('Cannot read') ? "Trying to access a property on undefined or null" : "An unexpected error occurred",
      fix: "Check the stack trace and verify all variables are defined before use",
      preventionTip: "Add null checks and use optional chaining (?.) to prevent this",
      severity: "MEDIUM"
    };
  }
}

module.exports = { getAIDiagnosis, explainError }