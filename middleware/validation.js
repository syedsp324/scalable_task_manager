const { body, validationResult } = require('express-validator');

// Validation middleware to check for errors
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }
  
  res.status(400);
  // Extract error messages
  const extractedErrors = [];
  errors.array().map(err => extractedErrors.push(err.msg));
  
  return next(new Error(extractedErrors.join(', ')));
};

// Auth validation rules
const registerRules = () => {
  return [
    body('name', 'Name is required').trim().notEmpty(),
    body('email', 'Please include a valid email').trim().isEmail().normalizeEmail(),
    body('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 })
  ];
};

const loginRules = () => {
  return [
    body('email', 'Please include a valid email').trim().isEmail().normalizeEmail(),
    body('password', 'Password is required').exists()
  ];
};

// Task validation rules
const taskRules = () => {
  return [
    body('title', 'Title is required').trim().notEmpty(),
    body('status').optional().isIn(['pending', 'completed']).withMessage('Status must be either pending or completed'),
    body('dueDate', 'Due date must be a valid date').optional().isISO8601()
  ];
};

module.exports = {
  validate,
  registerRules,
  loginRules,
  taskRules
};
