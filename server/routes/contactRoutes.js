import express from 'express';
import {
  submitContactMessage,
  getContactMessages,
  updateContactStatus,
  deleteContactMessage,
} from '../controllers/contactController.js';
import {
  contactRateLimiter,
  validateContactSubmission,
} from '../middleware/validationMiddleware.js';

const router = express.Router();

router.get('/', getContactMessages);
router.post('/', contactRateLimiter, validateContactSubmission, submitContactMessage);
router.patch('/:id', updateContactStatus);
router.delete('/:id', deleteContactMessage);

export default router;
