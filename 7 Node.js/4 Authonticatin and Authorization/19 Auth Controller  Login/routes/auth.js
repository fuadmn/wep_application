import express from 'express';
import { login, register } from '../controllers/Auth.js';

const router = express.Router();


// real crud operations
router.post('/register', register);
router.post('/login', login);

// export the router
export default router;