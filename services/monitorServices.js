const healthStore = {};

async function checkHealth(name, entry) {
  const start = Date.now();
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5000);
    const response = await fetch(entry.url, { signal: controller.signal });
    clearTimeout(timeout);

    const latency = Date.now() - start;
    const status = response.ok ? 'UP' : 'DEGRADED';

    entry.status = status;
    entry.latency = latency;
    entry.lastChecked = new Date().toISOString();
    entry.history.push({ status, latency, time: new Date().toISOString() });
    if (entry.history.length > 20) entry.history.shift();

    const upCount = entry.history.filter(h => h.status === 'UP').length;
    entry.uptime = Math.round((upCount / entry.history.length) * 100);

  } catch {
    entry.status = 'DOWN';
    entry.latency = null;
    entry.lastChecked = new Date().toISOString();
    entry.history.push({ status: 'DOWN', latency: null, time: new Date().toISOString() });
    if (entry.history.length > 20) entry.history.shift();
  }
}

function addService(name, url) {
  healthStore[name] = {
    name,
    url,
    status: 'CHECKING',
    latency: null,
    lastChecked: null,
    history: [],
    uptime: 100
  };

  checkHealth(name, healthStore[name]);
}

function getStatus(){
    return Object.values(healthStore)
}

setInterval(() => {
  Object.entries(healthStore).forEach(([name, entry]) => {
    checkHealth(name, entry);
  });
}, 15000);

module.exports = {addService, getStatus, checkHealth, healthStore}