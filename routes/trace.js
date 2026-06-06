const express = require('express')
const router = express.Router()
const { v4: uuidv4 } = require('uuid');
const {runService} = require('../services/traceService')
const {getAIDiagnosis} = require('../services/aiServices')
const {FIX_SUGGESTIONS} = require('../utils/constants')
const asyncHandler = require('../utils/asyncHandler')

router.get('/start-request', asyncHandler(async (req, res) => {
  const requestId = uuidv4();
  const results = [];

  const a = await runService('Service A', requestId, 0.15);
  results.push(a);

  let b = { service: 'Service B', status: 'SKIPPED', duration: 0, errorType: null };
  if (a.status === 'SUCCESS') {
    b = await runService('Service B', requestId, 0.4);
    results.push(b);
  } else { results.push(b); }

  let c = { service: 'Service C', status: 'SKIPPED', duration: 0, errorType: null };
  if (b.status === 'SUCCESS') {
    c = await runService('Service C', requestId, 0.15);
    results.push(c);
  } else { results.push(c); }

  const failures = results.filter(r => r.status === 'FAILED');
  const suggestions = failures.map(f => ({
    service: f.service,
    errorType: f.errorType,
    fix: FIX_SUGGESTIONS[f.errorType] || FIX_SUGGESTIONS.UNKNOWN
  }));

  const aiDiagnosis = failures.length > 0
    ? await getAIDiagnosis(requestId, results)
    : null;

  res.json({ requestId, results, failures, suggestions, aiDiagnosis });
}));

module.exports = router