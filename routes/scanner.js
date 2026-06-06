const express = require('express');
const router = express.Router()
const { scanRepository } = require('../services/githubService')
const db = require('../config/db')
const validate = require('../middleware/validate')
const asyncHandler = require('../utils/asyncHandler')
const logger = require('../config/logger')
const axios = require('axios')
const {v4:uuidv4} = require('uuid')

router.post('/', async (req, res) => {
  console.log("Repo URL:", req.body.repoUrl)

  try {
    const result = await scanRepository(req.body.repoUrl)
    console.log("Scan success")
    res.json(result)
  } catch (err) {
    console.error("SCAN FAILED:", err)
    res.status(500).json({ error: err.message })
  }
});




router.post('/deploy', async (req, res) => {
  const { scanId, repoUrl } = req.body;

  const VERCEL_API_KEY = process.env.VERCEL_API_KEY;

  if (!VERCEL_API_KEY) {
    return res.status(500).json({ error: 'VERCEL_API_KEY is not set in .env' });
  }

  // Parse GitHub repo URL → owner/repo
  const match = repoUrl.match(/github\.com\/([^\/]+)\/([^\/]+)/);
  if (!match) {
    return res.status(400).json({ error: 'Invalid GitHub repo URL' });
  }

  const [, owner, repoRaw] = match;
  const repoName = repoRaw.replace('.git', '');

  const VERCEL_TEAM_ID = process.env.VERCEL_TEAM_ID || null;

  try {
    // Step 1: Trigger Vercel deployment from GitHub repo
    // Add teamId query param if deploying to a team project
    const deployUrl = VERCEL_TEAM_ID
      ? `https://api.vercel.com/v13/deployments?teamId=${VERCEL_TEAM_ID}`
      : 'https://api.vercel.com/v13/deployments';

    const deployRes = await fetch(deployUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${VERCEL_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: repoName,
        gitSource: {
          type: 'github',
          org: owner,
          repo: repoName,
          ref: 'main'
        },
        projectSettings: {
          framework: null
        },
        ...(VERCEL_TEAM_ID && { teamId: VERCEL_TEAM_ID })
      })
    });

    const deployData = await deployRes.json();

    if (!deployRes.ok) {
      logger.error('Vercel deploy error:', JSON.stringify(deployData, null, 2));
      const errMsg = deployData.error?.message || 'Vercel deployment failed';
      // Give a helpful hint for the most common error
      const hint = errMsg.toLowerCase().includes('not found') || errMsg.toLowerCase().includes('repository')
        ? ' — Make sure this GitHub repo is imported into your Vercel dashboard first (vercel.com/new).'
        : '';
      return res.status(502).json({
        status: 'ERROR',
        error: errMsg + hint,
        vercelError: deployData.error || deployData,
        message: errMsg + hint
      });
    }

    const deploymentUrl = `https://${deployData.url}`;
    const inspectUrl = `https://vercel.com/deployments/${deployData.id}`;
    const buildLog = `Deployment ID: ${deployData.id}\nStatus: ${deployData.readyState || 'INITIATED'}\nURL: ${deploymentUrl}`;

    // Step 2: Save to DB
await db.query(`
  INSERT INTO repo_deployments 
  (scan_id, repo_url, status, deployment_url, build_log, timestamp)
  VALUES ($1, $2, $3, $4, $5, $6)
`, [
  scanId || uuidv4(),
  repoUrl,
  deployData.readyState || 'BUILDING',
  deploymentUrl,
  buildLog,
  new Date()
]);

    res.json({
      status: deployData.readyState || 'BUILDING',
      deploymentUrl,
      inspectUrl,
      message: `Deployment triggered successfully — it may take a minute to go live.`,
      deploymentId: deployData.id
    });

  } catch (err) {
    logger.error('Deploy error:', err.message);
    res.status(500).json({ error: 'Failed to deploy: ' + err.message });
  }
});

router.get('/history', async(req, res) => {
  const scans = await db.query(`
    SELECT * FROM repo_scans ORDER BY id DESC LIMIT 5
  `);
  res.json(scans);
});


router.post('/apply-fixes', async (req, res) => {
  try {
    const { repoUrl, fixes } = req.body

    const [_, owner, repo] = repoUrl.match(/github\.com\/([^/]+)\/([^/]+)/)

    for (const fix of fixes) {
      const { filePath, newContent } = fix

      // 1. Get file SHA
      const fileRes = await axios.get(
        `https://api.github.com/repos/${owner}/${repo}/contents/${filePath}`,
        {
          headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
        }
      )

      const sha = fileRes.data.sha

      // 2. Update file
      await axios.put(
        `https://api.github.com/repos/${owner}/${repo}/contents/${filePath}`,
        {
          message: `Auto-fix: ${filePath}`,
          content: Buffer.from(newContent).toString('base64'),
          sha
        },
        {
          headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
        }
      )
    }

    res.json({ success: true, message: 'Fixes committed to GitHub 🚀' })

  } catch (err) {
    console.error(err.response?.data || err.message)
    res.status(500).json({ error: err.message })
  }
})



module.exports = router;