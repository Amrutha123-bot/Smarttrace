const FIX_SUGGESTIONS = {
  TIMEOUT: "Service took too long. Add a timeout handler and retry mechanism with exponential backoff.",
  CRASH: "Service crashed unexpectedly. Add null checks, input validation, and a global error handler.",
  OVERLOAD: "Service is overloaded. Implement a rate limiter, load balancer, or horizontal scaling.",
  DEPENDENCY: "A downstream dependency failed. Add circuit breaker pattern and fallback logic.",
  UNKNOWN: "Unknown failure. Enable verbose logging and check service health endpoints."
};

const ERROR_TYPES = ['TIMEOUT', 'CRASH', 'OVERLOAD', 'DEPENDENCY'];

const SMART_FALLBACKS = {
  TIMEOUT: {
    rootCause: "Service B exceeded response threshold causing cascade failure downstream.",
    impact: "End users experienced request timeouts, potentially losing in-progress transactions.",
    priority: "HIGH",
    fix: "Implement retry logic with exponential backoff and set a 200ms timeout threshold on Service B.",
    preventionTip: "Add response time monitoring with alerts when latency exceeds 150ms for 3 consecutive requests."
  },
  CRASH: {
    rootCause: "Service B crashed due to an unhandled exception, blocking the entire request pipeline.",
    impact: "All downstream services were skipped, resulting in complete request failure for the user.",
    priority: "HIGH",
    fix: "Add a global error handler and input validation layer to Service B to prevent unhandled exceptions.",
    preventionTip: "Implement health check endpoints on each service and restart policies using a process manager like PM2."
  },
  OVERLOAD: {
    rootCause: "Service B was overwhelmed with concurrent requests beyond its processing capacity.",
    impact: "System degraded under load, causing failures that compound as traffic increases.",
    priority: "MEDIUM",
    fix: "Introduce a rate limiter and horizontal scaling strategy.",
    preventionTip: "Set up auto-scaling triggers based on CPU and memory thresholds."
  },
  DEPENDENCY: {
    rootCause: "Service A failed to reach a required downstream dependency.",
    impact: "The entire request was rejected at the first stage.",
    priority: "HIGH",
    fix: "Implement a circuit breaker pattern on Service A.",
    preventionTip: "Use dependency health checks at startup."
  }
};

const CODE_FIXES = {
  'No dotenv — env variables may be exposed': {
    title: 'Install and configure dotenv',
    steps: ['npm install dotenv'],
    code: `// Add at the very top of server.js
require('dotenv').config();

// Create a .env file in your root folder
DB_URL=mongodb://localhost:27017/myapp
API_KEY=your_secret_key_here
PORT=3001

// Access in your code
const port = process.env.PORT || 3001;`
  },
  'No helmet — API security headers missing': {
    title: 'Install and configure helmet',
    steps: ['npm install helmet'],
    code: `const helmet = require('helmet');
app.use(helmet());`
  },
  'No rate limiting — API abuse risk': {
    title: 'Add express-rate-limit',
    steps: ['npm install express-rate-limit'],
    code: `const rateLimit = require('express-rate-limit');
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { error: 'Too many requests.' }
});
app.use('/api/', limiter);`
  },
  'No test script found': {
    title: 'Add a test script',
    steps: ['npm install --save-dev jest'],
    code: `// In package.json:
"scripts": {
  "test": "jest",
  "test:watch": "jest --watch"
}`
  },
  'No start script — deployment may fail': {
    title: 'Add a start script',
    steps: [],
    code: `// In package.json:
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}`
  },
  'No start script — deployment will fail': {
    title: 'Add a start script',
    steps: [],
    code: `// In package.json:
"scripts": {
  "start": "node server.js",
  "dev": "nodemon server.js"
}`
  },
  'No README — poor documentation': {
    title: 'Create a README.md',
    steps: [],
    code: `# Project Name

## Setup
npm install
cp .env.example .env
npm start`
  },
  'No Dockerfile — not containerized': {
    title: 'Add a Dockerfile',
    steps: [],
    code: `FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3001
CMD ["node", "server.js"]`
  },
  'No .gitignore — secrets may be committed': {
    title: 'Create a .gitignore',
    steps: [],
    code: `node_modules/
.env
.env.local
dist/
build/
*.log
.DS_Store`
  }
};

module.exports = { FIX_SUGGESTIONS, ERROR_TYPES, SMART_FALLBACKS, CODE_FIXES };