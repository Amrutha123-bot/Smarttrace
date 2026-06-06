const ipData = {};
const BLOCKED_IPS = new Set();

const ipTracker = (req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress;
  const now = Date.now();

  if (BLOCKED_IPS.has(ip)) {
    return res.status(429).json({
      error: 'BLOCKED',
      message: 'Too many requests. You have been temporarily blocked.'
    });
  }

  if (!ipData[ip]) {
    ipData[ip] = { requests: [] };
  }

  // Sliding window (last 60 seconds)
  ipData[ip].requests = ipData[ip].requests.filter(t => now - t < 60000);
  ipData[ip].requests.push(now);

  const count = ipData[ip].requests.length;

  if (count > 30) {
    BLOCKED_IPS.add(ip);

    setTimeout(() => {
      BLOCKED_IPS.delete(ip);
    }, 5 * 60 * 1000);
  }

  next();
};

module.exports = {
  ipTracker,
  ipData,
  BLOCKED_IPS
};