require('dotenv').config();
module.exports = {
    port: process.env.PORT || 3001,
    anthropicKey: process.env.ANTHROPIC_API_KEY,
    // githubToken: process.env.GITHUB_TOKEN,
    failureRates: {
        serviceA: parseFloat(process.env.SERVICE_A_FAILURE_RATE) || 0.15,
        serviceB: parseFloat(process.env.SERVICE_B_FAILURE_RATE) || 0.40,
        serviceC: parseFloat(process.env.SERVICE_C_FAILURE_RATE) || 0.15,
    },
    db: {
        // path: process.env.DB_PATH || 'smarttrace.db'
        url :  process.env.DATABASE_URL
    }
}