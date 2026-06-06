const db = require('../config/db')

async function runService(name, requestId, failureRate = 0.3) {
  const start = Date.now();
  const delay = Math.floor(Math.random() * 350) + 50;
  await new Promise(r => setTimeout(r, delay));

  const failed = Math.random() < failureRate;
  const status = failed ? 'FAILED' : 'SUCCESS';
  const duration = Date.now() - start;

  let errorType = null
  if (failed) {
    const rand = Math.random()
    if (rand < 0.5) errorType = 'TIMEOUT'
    else if (rand < 0.8) errorType = 'OVERLOAD'
    else if (rand < 0.9) errorType = 'DEPENDENCY'
    else errorType = 'CRASH'
  }

  await db.query(`
    INSERT INTO logs (request_id, service, status, duration, error_type, timestamp)
    VALUES ($1, $2, $3, $4, $5, $6)
  `, [
    requestId,
    name,
    status,
    duration,
    errorType,
    new Date()
  ]);

  return { service: name, status, duration, errorType };
}

module.exports = { runService }