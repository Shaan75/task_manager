import express from 'express';
import { body } from 'express-validator';
import {
  getTasks,
  getTask,
  createTask,
  updateTask,
  toggleTask,
  deleteTask,
} from '../controllers/taskController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/error.js';

const router = express.Router();

// Every task route requires a valid JWT
router.use(protect);

router
  .route('/')
  .get(getTasks)
  .post(
    [
      body('title').trim().notEmpty().withMessage('Title is required'),
      body('status').optional().isIn(['pending', 'completed']).withMessage('Invalid status'),
    ],
    validate,
    createTask
  );

router.patch('/:id/toggle', toggleTask);

router
  .route('/:id')
  .get(getTask)
  .put(
    [
      body('title').optional().trim().notEmpty().withMessage('Title cannot be empty'),
      body('status').optional().isIn(['pending', 'completed']).withMessage('Invalid status'),
    ],
    validate,
    updateTask
  )
  .delete(deleteTask);

export default router;
