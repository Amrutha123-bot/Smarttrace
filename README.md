# SmartTrace v2.0 - AI-Powered Debugging & Monitoring System

A complete microservices debugging, monitoring, and deployment platform with AI-powered diagnostics.

## Features

### ✓ Request Tracing System
- **Service-to-Service Tracing**: Trace requests across Service A → B → C with detailed logs
- **File Path & Line Number Detection**: Exact location of errors in source code
- **Failure Detection**: Automatic detection of TIMEOUT, CRASH, OVERLOAD, DEPENDENCY failures
- **AI Diagnosis**: Claude AI analyzes failures and provides root cause analysis

### ✓ GitHub Repository Scanner
- **Deep File Analysis**: Scans repository structure, dependencies, and configuration
- **Issue Detection**: Identifies missing security configs, tests, documentation
- **Copy-Paste Ready Fixes**: Provides exact code snippets to fix each issue
- **Build System Detection**: Auto-detects Node.js, Python, Java, Go, Rust projects
- **Deployment Link Generation**: Generates working deployment URLs

### ✓ Health Monitoring System
- **Real-Time Service Status**: Monitor any HTTP endpoint for uptime
- **Latency Tracking**: Response time monitoring with history
- **Uptime Percentage**: Calculate and display service uptime
- **Visual Health Charts**: 20-point history visualization

### ✓ Metrics & Analytics
- **Success Rate Tracking**: Overall request success percentage
- **Average Latency**: Response time metrics across services
- **MTTR Calculation**: Mean Time To Resolve metrics
- **Per-Service Breakdown**: Detailed metrics by service

### ✓ Error Explanation
- **AI-Powered Analysis**: Claude AI explains any error message
- **Severity Classification**: LOW, MEDIUM, HIGH, CRITICAL
- **Root Cause Analysis**: Identifies what caused the error
- **Prevention Tips**: Suggests how to prevent similar errors

### ✓ API Abuse Protection
- **Rate Limiting**: 30 requests per minute per IP
- **IP Blocking**: Automatic blocking of abusive IPs
- **Request Tracking**: Monitor top requesting IPs

## Setup & Installation

### Prerequisites
- Node.js >= 18.0.0
- npm or yarn
- Anthropic API key (for AI features)

### Backend Setup

```bash
cd smarttrace
npm install
cp .env.example .env
# Add your ANTHROPIC_API_KEY to .env
npm start
```

Backend runs on `http://localhost:3001`

### Frontend Setup

```bash
cd smarttrace/frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

## API Endpoints

### Health & Status
- `GET /health` - Backend health check

### Request Tracing
- `GET /start-request` - Simulate and trace a request through services
- `GET /metrics` - Get aggregated metrics
- `GET /logs` - Get recent logs

### GitHub Scanning
- `POST /scan-repo` - Scan a GitHub repository
  ```json
  { "repoUrl": "https://github.com/owner/repo" }
  ```

### Health Monitoring
- `POST /monitor/add` - Add a service to monitor
  ```json
  { "name": "My Service", "url": "https://example.com/health" }
  ```
- `GET /monitor/status` - Get status of all monitored services

### Error Analysis
- `POST /explain-error` - Get AI explanation of an error
  ```json
  { "error": "Cannot read properties of undefined", "stack": "Node.js / React" }
  ```

### Deployments
- `GET /deployments` - Get deployment history

### Security
- `GET /abuse/stats` - Get API abuse statistics

## Database Schema

### logs
- `id` - Primary key
- `requestId` - Trace ID
- `service` - Service name
- `status` - SUCCESS/FAILED/SKIPPED
- `duration` - Response time in ms
- `errorType` - TIMEOUT/CRASH/OVERLOAD/DEPENDENCY
- `filePath` - Source file path
- `lineNumber` - Line number of error
- `severity` - HIGH/MEDIUM/LOW/CRITICAL
- `timestamp` - ISO timestamp

### trace_details
- `id` - Primary key
- `requestId` - Unique trace ID
- `traceData` - Full trace JSON
- `timestamp` - ISO timestamp

### metrics
- `id` - Primary key
- `requestId` - Associated request
- `service` - Service name
- `responseTime` - Response time in ms
- `errorRate` - Error percentage
- `uptime` - Uptime percentage
- `timestamp` - ISO timestamp

### deployments
- `id` - Primary key
- `repoUrl` - GitHub repository URL
- `projectName` - Project name
- `buildStatus` - SUCCESS/FAILED/PENDING
- `deploymentUrl` - Generated deployment URL
- `deploymentTime` - Deployment timestamp
- `createdAt` - Creation timestamp

### ai_diagnoses
- `id` - Primary key
- `requestId` - Associated request
- `diagnosis` - AI diagnosis JSON
- `timestamp` - ISO timestamp

### issues
- `id` - Primary key
- `repoUrl` - Repository URL
- `filePath` - File path
- `lineNumber` - Line number
- `issueType` - Issue type
- `severity` - Severity level
- `message` - Issue message
- `fix` - Fix code
- `timestamp` - ISO timestamp

## Architecture

```
SmartTrace
├── Backend (Node.js + Express)
│   ├── Service Simulation (A → B → C)
│   ├── AI Diagnosis Engine (Claude API)
│   ├── GitHub Scanner
│   ├── Health Monitor
│   ├── Metrics Aggregator
│   └── SQLite Database
├── Frontend (React + Vite)
│   ├── Dashboard (Trace Visualization)
│   ├── Repo Scanner UI
│   ├── Health Monitor UI
│   └── Error Explainer UI
└── Database (SQLite)
    ├── Logs & Traces
    ├── Metrics
    ├── Deployments
    └── AI Diagnoses
```

## Key Features Explained

### Request Tracing
When you click "Deploy & Trace", the system:
1. Generates a unique request ID
2. Simulates Service A (15% failure rate)
3. If A succeeds, runs Service B (40% failure rate)
4. If B succeeds, runs Service C (15% failure rate)
5. Logs all results with file paths and line numbers
6. Uses Claude AI to diagnose any failures
7. Stores complete trace in database

### GitHub Scanning
When you scan a repository:
1. Fetches repo metadata from GitHub API
2. Analyzes package.json for missing dependencies
3. Checks for security configs (dotenv, helmet, rate-limit)
4. Detects build system (Node.js, Python, Java, etc.)
5. Identifies missing files (README, Dockerfile, .gitignore)
6. Generates deployment link
7. Uses Claude AI for overall health assessment
8. Provides copy-paste ready fixes for each issue

### Health Monitoring
For each monitored service:
1. Checks HTTP endpoint every 15 seconds
2. Records response time and status
3. Maintains 20-point history
4. Calculates uptime percentage
5. Visualizes health with color-coded bars

### Error Explanation
When you paste an error:
1. Sends to Claude AI with tech stack context
2. Gets plain English explanation
3. Identifies root cause
4. Provides step-by-step fix
5. Suggests prevention strategies
6. Classifies severity level

## Environment Variables

```env
ANTHROPIC_API_KEY=sk-ant-...
PORT=3001
NODE_ENV=development
```

## Performance Metrics

- **Average Latency**: ~150-200ms per service
- **Success Rate**: Configurable (default 70%)
- **Database**: SQLite with indexed queries
- **Rate Limit**: 30 requests/minute per IP
- **Health Check Interval**: 15 seconds

## Troubleshooting

### Backend won't start
```bash
# Check if port 3001 is in use
lsof -i :3001
# Kill process if needed
kill -9 <PID>
```

### AI features not working
- Verify ANTHROPIC_API_KEY is set in .env
- Check API key is valid and has credits
- Ensure internet connection is available

### Database errors
```bash
# Reset database
rm smarttrace.db
npm start
```

### Frontend can't connect to backend
- Ensure backend is running on port 3001
- Check CORS is enabled
- Verify API URL in frontend code

## Production Deployment

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3001
CMD ["node", "server.js"]
```

### Environment
- Use production-grade database (PostgreSQL)
- Enable HTTPS
- Set up proper logging
- Configure monitoring alerts
- Use process manager (PM2)

## License

ISC

## Support

For issues or questions, check the GitHub repository or contact the development team.
