const express = require('express');
const router = express.Router()
const { explainError } = require('../services/aiServices')
const validate = require('../middleware/validate')
const asyncHandler = require('../utils/asyncHandler')

router.post('/explain-error', validate('explainError'), asyncHandler(async (req, res) => {
  const {error, stack} = req.body;
  const result = await explainError(error, stack);

  res.json(result);
}));

module.exports = router