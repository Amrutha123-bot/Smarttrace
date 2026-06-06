const { CODE_FIXES } = require('../utils/constants')
const { v4: uuidv4 } = require('uuid');
const db = require('../config/db');
const logger = require('../config/logger')
function detectProjectType(files) {
  const fileNames = Object.keys(files)

  // 🔥 Helper checks
  const has = (name) => fileNames.some(f => f.endsWith(name))
  const hasExt = (ext) => fileNames.some(f => f.endsWith(ext))

  // ── 1. STATIC FRONTEND (HTML/CSS) ─────────────────────
  if (hasExt('.html') && !has('package.json')) {
    return 'frontend-static'
  }

  // ── 2. NODE PROJECT ───────────────────────────────────
  if (files['package.json']) {
    try {
      const pkg = JSON.parse(files['package.json'])

      const deps = {
        ...pkg.dependencies,
        ...pkg.devDependencies
      }

      const hasReact = deps?.react
      const hasVue = deps?.vue
      const hasExpress = deps?.express
      const hasNext = deps?.next

      // 🔥 MERN / Fullstack
      if (hasReact && hasExpress) {
        return 'fullstack'
      }

      // 🔥 Frontend frameworks
      if (hasReact || hasVue || hasNext) {
        return 'frontend'
      }

      // 🔥 Backend Node
      if (hasExpress) {
        return 'backend-node'
      }

      return 'node'
    } catch {
      return 'node'
    }
  }

  // ── 3. PYTHON PROJECT ─────────────────────────────────
  if (has('requirements.txt') || hasExt('.py')) {
    if (has('manage.py')) return 'backend-django'
    if (has('app.py') || has('main.py')) return 'backend-flask'
    return 'python'
  }

  // ── 4. JAVA PROJECT ───────────────────────────────────
  if (has('pom.xml') || has('build.gradle') || hasExt('.java')) {
    return 'java'
  }

  // ── 5. OTHER ──────────────────────────────────────────
  if (hasExt('.php')) return 'php'
  if (hasExt('.go')) return 'go'

  return 'unknown'
}
function simulateBuild(files, stack = []) {
  // 🟢 NODE PROJECT
  if (stack && stack.includes('Node.js')) {
    let pkg = null
    try {
      pkg = JSON.parse(files['package.json'])
    } catch { }

    if (!pkg) {
      return {
        status: "FAILED",
        reason: "Invalid package.json",
        fix: "Fix JSON syntax"
      }
    }

    if (!pkg.scripts?.start) {
      return {
        status: "FAILED",
        reason: "Missing start script",
        fix: "Add \"start\": \"node server.js\""
      }
    }

    return { status: "SUCCESS", reason: "Node app ready", fix: null }
  }

  // 🟡 PYTHON PROJECT
  if (stack.includes('Python')) {
    if (!files['requirements.txt']) {
      return {
        status: "FAILED",
        reason: "Missing requirements.txt",
        fix: "Run pip freeze > requirements.txt"
      }
    }

    return { status: "SUCCESS", reason: "Python app ready", fix: null }
  }

  // 🔵 JAVA PROJECT
  if (stack.includes('Java')) {
    if (!files['pom.xml'] && !files['build.gradle']) {
      return {
        status: "FAILED",
        reason: "No build config (pom.xml/gradle)",
        fix: "Add Maven or Gradle config"
      }
    }

    return { status: "SUCCESS", reason: "Java build config found", fix: null }
  }

  // 🟣 STATIC FRONTEND
  if (files['index.html']) {
    return {
      status: "SUCCESS",
      reason: "Static site ready",
      fix: null
    }
  }

  return {
    status: "UNKNOWN",
    reason: "Cannot determine build system",
    fix: null
  }
}
// 🔥 DAY 9 UPGRADE FUNCTIONS

function analyzeProjectAdvanced(files, projectType) {
  const issues = []

  let pkg = null
  try {
    pkg = files['package.json']
      ? JSON.parse(files['package.json'])
      : null
  } catch { }

  // 🚨 Missing start script
  if (pkg && !pkg.scripts?.start) {
    issues.push({
      problem: "Missing start script",
      why: "Node apps need a start script to run",
      fix: "Add \"start\": \"node server.js\" in package.json",
      impact: "Deployment will fail"
    })
  }

  // 🚨 Missing .env
  if (projectType === 'backend' && !files['.env']) {
    issues.push({
      problem: "Missing environment config",
      why: "Backend apps need env variables",
      fix: "Create a .env file",
      impact: "Deployment may fail"
    })
  }

  // 🚨 Port not defined
  const usesExpress = Object.values(files).some(f => f.includes('express('))
  const hasPort = Object.values(files).some(f => f.includes('process.env.PORT'))

  if (usesExpress && !hasPort) {
    issues.push({
      problem: "Port not configurable",
      why: "Apps should use process.env.PORT",
      fix: "Use process.env.PORT || 3000",
      impact: "Deployment issues on cloud platforms"
    })
  }

  return issues
}

function calculateHealthScore(allIssues) {
  let score = 100

  allIssues.forEach(i => {
    if (i.severity === 'CRITICAL') score -= 25
    else if (i.severity === 'MAJOR') score -= 15
    else score -= 5
  })

  return Math.max(score, 0)
}

function checkDeployReadyAdvanced(allIssues, buildResult) {
  const hasCritical = allIssues.some(i => i.severity === 'CRITICAL')

  if (hasCritical || buildResult.status === 'FAILED') {
    return {
      deployReady: false,
      message: "Fix issues before deployment (build failing)"
    }
  }

  return {
    deployReady: true,
    message: "Ready to deploy"
  }
}

const GITHUB_HEADERS = {
  'Accept': 'application/vnd.github.v3+json',
  ...(process.env.GITHUB_TOKEN && {
    'Authorization': `token ${process.env.GITHUB_TOKEN}`
  })
};

async function fetchRepoTree(owner, repo, sha) {
  const res = await fetch(
    `https://api.github.com/repos/${owner}/${repo}/git/trees/${sha}?recursive=1`,
    { headers: GITHUB_HEADERS }
  );
  const data = await res.json();
  return data.tree || [];
}
async function getRepoData(repoUrl) {
  const match = repoUrl.match(/github\.com\/([^\/]+)\/([^\/]+)/);
  if (!match) throw new Error('Invalid GitHub URL');

  const owner = match[1];
  const repo = match[2].replace('.git', '');

  const base = `https://api.github.com/repos/${owner}/${repo}`;

  const infoRes = await fetch(base, { headers: GITHUB_HEADERS });
  const info = await infoRes.json();

  if (info.message === 'Not Found') {
    throw new Error('Repo not found');
  }

  const tree = await fetchRepoTree(owner, repo, info.default_branch || 'main');

  return { owner, repo, info, tree };
}

async function scanRepository(repoUrl) {
  const scanId = uuidv4();

  try {
    const match = repoUrl.match(/github\.com\/([^\/]+)\/([^\/]+)/);
    if (!match) throw new Error('Invalid GitHub URL')

    const owner = match[1];
    const repo = match[2].replace('.git', '');
    const base = `https://api.github.com/repos/${owner}/${repo}`;

    // ── Step 1: Repo info ─────────────────────────────────────
    const infoRes = await fetch(base, { headers: GITHUB_HEADERS });
    const info = await infoRes.json();

    if (info.message === 'Not Found') {
      throw new Error('Repo not found or is private')
    }

    // ── Step 2: Recursive file tree ───────────────────────────
    const tree = await fetchRepoTree(owner, repo, info.default_branch || 'main');

    const allFiles = tree
      .filter(f => f.type === 'blob')
      .map(f => f.path);
    console.log("All files:", allFiles)
    const sourceExtensions = [
      '.js', '.ts', '.jsx', '.tsx', '.py', '.java',
      '.go', '.rs', '.php', '.rb', '.cpp', '.c', '.html', '.css'
    ];

    const configFiles = [
      'package.json', 'requirements.txt', 'server.js',
      'index.js', 'app.js', 'main.py', 'app.py',
      '.env.example', 'docker-compose.yml', 'vercel.json',
      'pyproject.toml', 'setup.py', 'Dockerfile'
    ];

    // Pick files to read: config files first, then source files
    const filesToRead = [
      ...allFiles
        .filter(f => !f.endsWith('/')) // ✅ remove directories
        .filter(f => configFiles.includes(f.split('/').pop())),

      ...allFiles
        .filter(f => !f.endsWith('/')) // ✅ remove directories
        .filter(f =>
          sourceExtensions.some(ext => f.endsWith(ext)) &&
          !configFiles.includes(f.split('/').pop())
        )
        .slice(0, 8)
    ].slice(0, 12);

    // ── Step 3: Read file contents ────────────────────────────
    const fileContents = {};
    const issues = [];
    await Promise.all(filesToRead.map(async filePath => {
      try {
        const url = `https://raw.githubusercontent.com/${owner}/${repo}/${info.default_branch || 'main'}/${filePath}`
        const r = await fetch(url, { headers: GITHUB_HEADERS });
        if (!r.ok) {
          console.warn(`GitHub fetch failed: ${url} (${r.status})`)
          return
        }

        const text = await r.text();
        fileContents[filePath] = text.slice(0, 4000)
        // 🔥 HTML/CSS specific checks
        if (filePath.endsWith('.html')) {
          if (!text.includes('<html')) {
            issues.push({
              severity: 'MEDIUM',
              file: filePath,
              type: 'HTML Structure',
              msg: 'Missing <html> tag'
            })
          }

          if (!text.includes('<head>')) {
            issues.push({
              severity: 'LOW',
              file: filePath,
              type: 'HTML Structure',
              msg: 'Missing <head> section'
            })
          }
        }

        if (filePath.endsWith('.css')) {
          if (text.includes('!important')) {
            issues.push({
              severity: 'LOW',
              file: filePath,
              type: 'CSS Practice',
              msg: 'Avoid excessive !important usage'
            })
          }
        }
      } catch (err) {
        logger.error(`Failed to read ${filePath}:`, err.message);
      }
    }));
    const projectType = detectProjectType(fileContents)
    //detecting the project frontend or backend or both
    const rootFiles = allFiles.map(f => f.split('/').pop());
    console.log("Detected project type:", projectType)

    // ── Step 4: Detect stack ──────────────────────────────────

    const stack = [];

    const isPython = rootFiles.includes('requirements.txt') ||
      rootFiles.includes('setup.py') ||
      rootFiles.includes('Pipfile') ||
      rootFiles.includes('pyproject.toml');
    const isNode = rootFiles.includes('package.json') && !isPython;

    if (isPython) stack.push('Python');
    if (isNode) stack.push('Node.js');
    if (rootFiles.includes('pom.xml')) stack.push('Java');
    if (rootFiles.includes('go.mod')) stack.push('Go');
    if (rootFiles.includes('Cargo.toml')) stack.push('Rust');
    if (rootFiles.includes('composer.json')) stack.push('PHP');
    if (rootFiles.includes('Gemfile')) stack.push('Ruby');
    if (info.language && !stack.some(s =>
      s.toLowerCase() === info.language.toLowerCase())) {
      stack.push(info.language);
    }
    if (rootFiles.includes('Dockerfile')) stack.push('Docker');
    if (rootFiles.includes('docker-compose.yml')) stack.push('Docker Compose');
    if (rootFiles.includes('vercel.json')) stack.push('Vercel');
    if (allFiles.some(f => f.startsWith('.github'))) stack.push('GitHub Actions');

    // ── Step 5: Config issues ─────────────────────────────────

    // ✅ Check if package.json exists
    if (projectType !== 'frontend-static' && !fileContents['package.json']) {
      issues.push({
        severity: 'CRITICAL',
        file: 'package.json',
        type: 'Missing File',
        msg: 'Missing package.json',
        fix: null
      })
    }
    if (isNode && fileContents['package.json']) {
      try {
        const pkg = JSON.parse(fileContents['package.json']);
        // ✅ Check start script

        const deps = { ...pkg.dependencies, ...pkg.devDependencies };
        if (!deps['dotenv'])
          issues.push({ severity: 'MAJOR', file: 'package.json', line: null, type: 'Missing Dependency', msg: 'No dotenv — env variables may be exposed', fix: CODE_FIXES['No dotenv — env variables may be exposed'] });
        if (!deps['helmet'])
          issues.push({ severity: 'MAJOR', file: 'package.json', line: null, type: 'Security Risk', msg: 'No helmet — API security headers missing', fix: CODE_FIXES['No helmet — API security headers missing'] });
        if (!deps['express-rate-limit'])
          issues.push({ severity: 'MAJOR', file: 'package.json', line: null, type: 'Security Risk', msg: 'No rate limiting — API abuse risk', fix: CODE_FIXES['No rate limiting — API abuse risk'] });
        if (!pkg.scripts?.test)
          issues.push({ severity: 'MINOR', file: 'package.json', line: null, type: 'Missing Config', msg: 'No test script found', fix: CODE_FIXES['No test script found'] });
        if (!pkg.scripts?.start)
          issues.push({ severity: 'CRITICAL', file: 'package.json', line: null, type: 'Deployment Risk', msg: 'No start script — deployment will fail', fix: CODE_FIXES['No start script — deployment will fail'] });
      } catch (err) {
        logger.error('Failed to parse package.json:', err.message);
      }
    }

    if (isPython) {
      if (!rootFiles.includes('requirements.txt'))
        issues.push({ severity: 'CRITICAL', file: 'root', line: null, type: 'Missing File', msg: 'No requirements.txt — dependencies undocumented', fix: null });
    }

    if (!rootFiles.includes('README.md') && !rootFiles.includes('readme.md'))
      issues.push({ severity: 'MINOR', file: 'root', line: null, type: 'Documentation', msg: 'No README — poor documentation', fix: CODE_FIXES['No README — poor documentation'] });
    if (!rootFiles.includes('Dockerfile'))
      issues.push({ severity: 'MINOR', file: 'root', line: null, type: 'Missing Config', msg: 'No Dockerfile — not containerized', fix: CODE_FIXES['No Dockerfile — not containerized'] });
    if (!rootFiles.includes('.gitignore'))
      issues.push({ severity: 'MAJOR', file: 'root', line: null, type: 'Security Risk', msg: 'No .gitignore — secrets may be committed', fix: CODE_FIXES['No .gitignore — secrets may be committed'] });
    if (!rootFiles.includes('LICENSE'))
      issues.push({ severity: 'MINOR', file: 'root', line: null, type: 'Legal', msg: 'No LICENSE file — usage rights undefined', fix: null });

    // 🔥 DAY 9: Advanced analysisconst projectType = detectProjectType(fileContents)
    
    const advancedIssues = analyzeProjectAdvanced(fileContents, projectType)

    // Merge both issues
    const allIssues = [
      ...issues,
      ...advancedIssues.map(i => ({
        severity: 'MAJOR',
        file: 'analysis',
        line: null,
        type: 'Advanced Check',
        msg: i.problem,
        fix: {
          title: i.problem,
          code: i.fix
        }
      }))
    ]

    const healthScore = calculateHealthScore(allIssues)
    const buildResult = {
      status: 'READY',
      message: 'Build handled during deployment'
    }
    const deployCheck = checkDeployReadyAdvanced(allIssues, buildResult)
    // ── Step 6: Deep AI analysis ──────────────────────────────
    const filesSummary = Object.entries(fileContents)
      .filter(([, content]) => content)
      .map(([name, content]) => `\n\n=== FILE: ${name} ===\n${content}`)
      .join('')
      .slice(0, 10000);

    let aiAnalysis = null;
    try {
      const deepPrompt = `You are a senior software engineer doing a deep code review.

Repository: ${owner}/${repo}
Primary language: ${stack[0] || info.language}
Total files in repo: ${allFiles.length}
Files analyzed: ${Object.keys(fileContents).join(', ')}

Here are the actual file contents:
${filesSummary}

Analyze these files carefully and return ONLY a JSON object in this exact format (no extra text):
{
  "overallHealth": "CRITICAL or WARNING or GOOD",
  "summary": "2 sentence overall assessment based on the ACTUAL code you read",
  "deployReady": true or false,
  "topRisk": "the single biggest risk found in the ACTUAL code",
  "quickWin": "single most impactful thing to fix today based on actual code",
  "lineIssues": [
    {
      "filePath": "exact/file/path.js",
      "lineNumber": 12,
      "severity": "CRITICAL or MAJOR or MINOR",
      "issueType": "Security or Performance or Logic or Syntax or Dependency or Structure",
      "problem": "specific problem found on this exact line",
      "originalCode": "the actual problematic code from the file",
      "fixExplanation": "why this needs to change",
      "replacementCode": "the exact fixed code",
      "action": "REPLACE_LINE or INSERT_LINE_BEFORE or INSERT_LINE_AFTER or DELETE_LINE"
    }
  ],
  "securityIssues": ["specific security issues found in the actual code"],
  "performanceIssues": ["specific performance issues found in the actual code"],
  "positives": ["things this codebase actually does well"]
}

IMPORTANT: Base ALL analysis on the actual file contents provided above.
Do NOT give generic advice. Every issue must reference specific code you actually read.
Return maximum 8 lineIssues.`;

      const aiRes = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': process.env.ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-3-haiku-20240307',
          max_tokens: 2000,
          messages: [{ role: 'user', content: deepPrompt }]
        })
      });

      const aiData = await aiRes.json();
      logger.info('AI scan response status:', aiData.type || 'ok');

      if (aiData.content?.[0]?.text) {
        const text = aiData.content[0].text.trim();
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          aiAnalysis = JSON.parse(jsonMatch[0]);
          // Save line issues to DB
          if (aiAnalysis.lineIssues?.length > 0) {
            for (const issue of aiAnalysis.lineIssues) {
              await db.query(`
    INSERT INTO repo_issues
    (scan_id, file_path, line_number, severity, issue_type, problem, original_code, replacement_code, action, timestamp)
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
  `, [
                scanId,
                issue.filePath,
                issue.lineNumber,
                issue.severity,
                issue.issueType,
                issue.problem,
                issue.originalCode,
                issue.replacementCode,
                issue.action,
                new Date()
              ]);
            }
          }
        }
      }
    } catch (err) {
      logger.error('Deep AI analysis failed:', err.message);
    }

    // ── Step 7: Recent commits ────────────────────────────────
    let commits = [];

    try {
      const commitsRes = await fetch(`${base}/commits?per_page=5`, {
        headers: GITHUB_HEADERS
      });

      if (!commitsRes.ok) {
        console.warn("Commits fetch failed:", commitsRes.status);
      } else {
        commits = await commitsRes.json();
      }
    } catch (err) {
      console.warn("Commits error:", err.message);
    }

    // ── Step 8: Group issues ──────────────────────────────────
    const groupedIssues = {
      critical: issues.filter(i => i.severity === 'CRITICAL'),
      major: issues.filter(i => i.severity === 'MAJOR'),
      minor: issues.filter(i => i.severity === 'MINOR'),
    };

    // ── Step 9: Save scan to DB ───────────────────────────────
    await db.query(`
  INSERT INTO repo_scans (
    scan_id,
    repo_url,
    repo_name,
    language,
    health,
    issue_count,
    files_read,
    created_at
  )
  VALUES ($1, $2, $3, $4, $5, $6, $7, NOW())
`, [
      scanId,
      repoUrl,
      `${owner}/${repo}`,
      info.language,
      aiAnalysis?.overallHealth || 'UNKNOWN',
      issues.length,
      Object.keys(fileContents).length
    ])

    return ({
      scanId,
      repo: {
        owner, name: repo,
        description: info.description,
        language: info.language,
        stars: info.stargazers_count,
        forks: info.forks_count,
        url: repoUrl,
        totalFiles: allFiles.length
      },
      stack,
      filesAnalyzed: Object.keys(fileContents),
      issues: allIssues,
      groupedIssues: {
        critical: allIssues.filter(i => i.severity === 'CRITICAL'),
        major: allIssues.filter(i => i.severity === 'MAJOR'),
        minor: allIssues.filter(i => i.severity === 'MINOR'),
      },
      healthScore,
      projectType,
      build: buildResult,
      deployReady: deployCheck.deployReady,
      deployMessage: deployCheck.message,
      commits: Array.isArray(commits) ? commits.slice(0, 5).map(c => ({
        message: c.commit.message.split('\n')[0],
        author: c.commit.author.name,
        date: c.commit.author.date
      })) : [],
      aiAnalysis,
      aiReview: aiAnalysis ? {
        health: aiAnalysis.overallHealth,
        summary: aiAnalysis.summary,
        topRisk: aiAnalysis.topRisk,
        quickWin: aiAnalysis.quickWin,
        deployReady: aiAnalysis.deployReady
      } : null
    });

  } catch (err) {
    console.error("FULL ERROR:", err)

    logger.error("Scan error", {
      message: err.message,
      stack: err.stack,
      data: err.response?.data
    })

    throw new Error(err.message || JSON.stringify(err))
  }

}


module.exports = {
  scanRepository,
  getRepoData,
  fetchRepoTree
}