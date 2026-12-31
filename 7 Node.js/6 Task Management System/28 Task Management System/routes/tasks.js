import express from 'express';
import { createTask } from '../controllers/taskControllers.js';
import { protect } from '../middlewares/auth.js';

const router = express.Router();

router.post('/', protect, createTask)

// export the router
export default router;