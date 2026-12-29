import { Router } from 'express';
import { body, param } from 'express-validator';
import {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  getSummary,
} from '../controllers/transactionController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';
import { CATEGORIES } from '../models/Transaction.js';

const router = Router();

// Every transaction route requires a logged-in user
router.use(protect);

const transactionRules = [
  body('title').trim().notEmpty().withMessage('Title is required').isLength({ max: 100 }),
  body('amount').isFloat({ gt: 0 }).withMessage('Amount must be greater than 0').toFloat(),
  body('type').isIn(['income', 'expense']).withMessage('Type must be income or expense'),
  body('category').isIn(CATEGORIES).withMessage('Invalid category'),
  body('date').isISO8601().withMessage('A valid date is required').toDate(),
  body('note').optional().trim().isLength({ max: 300 }).withMessage('Note is too long'),
];

const idRule = [param('id').isMongoId().withMessage('Invalid transaction id')];

// NOTE: /summary must be declared before /:id-style routes so it isn't treated as an id
router.get('/summary', getSummary);

router.route('/').get(getTransactions).post(transactionRules, validate, createTransaction);

router
  .route('/:id')
  .put(idRule, transactionRules, validate, updateTransaction)
  .delete(idRule, validate, deleteTransaction);

export default router;
