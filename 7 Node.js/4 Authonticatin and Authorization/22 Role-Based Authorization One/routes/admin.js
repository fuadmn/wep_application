import express from 'express';
import { protect } from '../middlewares/auth.js';
const router = express.Router();


router.get('/dashboard', (req,res) => {
    res.json({ message: `Welcome to the admin dashboard, ` })
})
 
// export the router
export default router;