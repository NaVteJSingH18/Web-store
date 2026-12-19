import { Router } from 'express';
import { register } from '../controllers/auth.controller.js';
import { validateRequest } from '../middleware/validateRequest.js';
import { registerValidation } from '../validators/auth.validators.js';

const router = Router();

router.post('/register', registerValidation, validateRequest, register);

export default router;
