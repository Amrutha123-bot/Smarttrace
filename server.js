require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');


const traceRoutes = require('./routes/trace')
const monitorRoutes = require('./routes/monitor')
const scannerRoutes = require('./routes/scanner')
const errorRoutes = require('./routes/errors')

const {ipTracker}= require('./middleware/ipTracker')
const errorHandler = require('./middleware/errorHandler')
const logger = require('./config/logger')

const CODE_FIXES = require('./utils/constants').CODE_FIXES

const app = express();
app.use(cors());
app.use(express.json());
app.use(ipTracker);
app.use(errorHandler)

app.use('/', traceRoutes);
app.use('/', monitorRoutes)
app.use('/scan-repo',scannerRoutes)
app.use('/', errorRoutes)


// ── DATABASE ────────────────────────────────────────────────


// ── CONSTANTS ────────────────────────────────────────────────

// ── GITHUB HELPER ─────────────────────────────────────────────




// ── API ABUSE TRACKER ─────────────────────────────────────────


// ── SERVICE SIMULATION ────────────────────────────────────────


// ── AI DIAGNOSIS ──────────────────────────────────────────────


// ── TRACE ENDPOINT ────────────────────────────────────────────


// ── METRICS ───────────────────────────────────────────────────


// ── LOGS ──────────────────────────────────────────────────────
// ── GITHUB REPO SCANNER ───────────────────────────────────────


// ── APPLY FIXES ───────────────────────────────────────────────


// ── DEPLOY VIA VERCEL API ─────────────────────────────────────


// ── SCAN HISTORY ──────────────────────────────────────────────


// ── URL HEALTH MONITOR ────────────────────────────────────────





// ── ABUSE STATS ───────────────────────────────────────────────


// ── AI ERROR EXPLAINER ────────────────────────────────────────


// ── START ──────────────────────────────────────────────────────
app.listen(3001, () => logger.info('SmartTrace running on http://localhost:3001'));
