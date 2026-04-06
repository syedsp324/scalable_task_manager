const express = require('express');
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const { protect } = require('../middleware/authMiddleware');
const { validate, taskRules } = require('../middleware/validation');

const router = express.Router();

// All task routes are protected
router.use(protect);

router
  .route('/')
  .get(getTasks)
  .post(taskRules(), validate, createTask);

router
  .route('/:id')
  .get(getTask)
  .put(taskRules(), validate, updateTask)
  .delete(deleteTask);

module.exports = router;
