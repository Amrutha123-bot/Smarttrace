const express = require('express')
const router = express.Router()
const db = require('../config/db')
const {addService, getStatus, checkHealth, healthStore} = require('../services/monitorServices')
const validate = require('../middleware/validate')

router.post('/monitor/add', validate('monitorAdd'), (req, res) => {
  const { name, url } = req.body;
  if (!name || !url) return res.status(400).json({ error: 'name and url required' });

  addService(name, url)

  checkHealth(name, healthStore[name]);
  res.json({ message: `Now monitoring ${name}`, url });
});

router.get('/monitor/status', (req, res) => {
  res.json(getStatus());
});

router.get('/metrics', async (req, res) => {
  try {
    const totalRes = await db.query('SELECT COUNT(DISTINCT request_id) as c FROM logs');
    const failedRes = await db.query("SELECT COUNT(DISTINCT request_id) as c FROM logs WHERE status='FAILED'");
    const avgTimeRes = await db.query('SELECT AVG(duration) as a FROM logs');
    const byServiceRes = await db.query(`
      SELECT service,
             COUNT(*) as total,
             SUM(CASE WHEN status='FAILED' THEN 1 ELSE 0 END) as failures,
             AVG(duration) as avgDuration
      FROM logs GROUP BY service
    `);

    const total = totalRes.rows[0]?.c || 0;
    const failed = failedRes.rows[0]?.c || 0;
    const avgTime = avgTimeRes.rows[0]?.a || 0;
    const byService = byServiceRes.rows || [];

    res.json({
      totalRequests: total,
      failedRequests: failed,
      successRate: total ? (((total - failed) / total) * 100).toFixed(1) : 100,
      avgLatencyMs: Math.round(avgTime),
      mttrMs: Math.round(avgTime * 1.8),
      byService: byService.map(s => ({
        ...s,
        avgduration: Math.round(s.avgduration || 0)
      }))
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Metrics failed' });
  }
});


router.get('/logs', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM logs ORDER BY id DESC LIMIT 100');
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Logs fetch failed' });
  }
});



module.exports = router