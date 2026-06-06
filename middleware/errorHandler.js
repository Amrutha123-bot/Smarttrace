const logger = require('../config/logger')

function errorHandler(err, req, res, next){
    logger.error(`[ERROR] ${new Date().toISOString()} - ${err.message}`)
    logger.error(err.stack)

    //don't leak error details in production
    const isDev= process.env.NODE_ENV != 'production'

    res.status(err.status || 500).json({
        error: err.message || 'Internal server error',
        stack: isDev? err.stack:undefined,
        timestamp: new Date().toISOString()
    })
}
module.exports = errorHandler