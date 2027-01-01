import express from 'express';
import { protect } from '../middlewares/auth.js';
import { upload } from '../middlewares/upload.js';
import { updateUser } from '../controllers/users.js';

const router = express.Router();

router.post('/profile-picture', protect, upload.single('file'), updateUser)

// export the router
export default router;