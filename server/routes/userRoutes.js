import { Router } from 'express';
import { body } from 'express-validator';
import { updateBudget } from '../controllers/userController.js';
import { protect } from '../middleware/authMiddleware.js';
import { validate } from '../middleware/validate.js';

const router = Router();

router.put(
  '/budget',
  protect,
  [
    body('monthlyBudget')
      .isFloat({ min: 0 })
      .withMessage('Budget must be a positive number')
      .toFloat(),
  ],
  validate,
  updateBudget
);

export default router;
