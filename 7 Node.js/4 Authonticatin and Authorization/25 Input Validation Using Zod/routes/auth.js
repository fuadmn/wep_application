import express from 'express';
import { login, register } from '../controllers/auth.js';
import { protect } from '../middlewares/auth.js';
import { validate } from '../middlewares/validateZed.js';
import { createUserSchemes } from '../schemes/usersSchemes..js';

const router = express.Router();


// real crud operations
router.post('/register',validate(createUserSchemes), register);
router.post('/login', login);

// Protected routes

router.get('/profile', protect, (req, res) => {
    console.log("req.user", req.user);
    
    res.json(req.user);
})


// export the router
export default router;