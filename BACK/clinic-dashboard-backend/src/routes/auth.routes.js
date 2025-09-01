// src/routes/auth.routes.js
import { Router } from 'express';
import { register, loginPassword, me, changePassword, loginFace, registerFace } from '../controllers/auth.controller.js';
import { requireAuth } from '../middleware/auth.js';

const router = Router();

router.post('/register', register);              // opcional
router.post('/login-password', loginPassword);   // login con email+password
router.post('/login-face', loginFace);
router.get('/me', requireAuth, me);              // info del usuario (token)
router.post('/change-password', requireAuth, changePassword);
router.post('/register-face', requireAuth, registerFace);

export default router;
