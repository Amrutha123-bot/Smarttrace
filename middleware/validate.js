const Joi = require('joi');

const schemas = {
    scanRepo: Joi.object({
        repoUrl: Joi.string().uri().pattern(/github\.com/).required().messages({
            'string.pattern.base': 'URL must be a GitHub repository',
            'any.required': 'repoUrl is required'
        })
    }),
    explainError: Joi.object({
        error: Joi.string().min(5).max(2000).required(),
        stack: Joi.string().max(200).optional()
    }),

    monitorAdd: Joi.object({
        name: Joi.string().min(1).max(50).required(),
        url: Joi.string().uri().required()
    })


}

function validate(schemaName) {
  return (req, res, next) => {
    const { error } = schemas[schemaName].validate(req.body)
    if (error) {
      return res.status(400).json({
        error:   'Validation failed',
        details: error.details[0].message
      })
    }
    next()
  }
}

module.exports = validate