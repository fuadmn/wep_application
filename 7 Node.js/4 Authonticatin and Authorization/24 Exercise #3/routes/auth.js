import express from 'express';
import { login, register } from '../controllers/authController.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();


// real crud operations
router.post('/register', register);
router.post('/login', login);

// Protected routes

router.get('/profile', protect, (req, res) => {
    res.json("protected route.");
})


// export the router
export default router;
