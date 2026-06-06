const express = require('express');
const router = express.Router();

const { ipData, BLOCKED_IPS } = require('../middleware/ipTracker');

router.get('/abuse/stats', (req, res) => {
  res.json({
    trackedIPs: Object.keys(ipData).length,
    blockedIPs: Array.from(BLOCKED_IPS),
    topRequests: Object.entries(ipData)
      .map(([ip, data]) => ({
        ip,
        count: data.requests.length
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10)
  });
});

module.exports = router;