import express from 'express';
import { getPost, getPostsInfo } from '../controllers/post.js';
const router = express.Router();

router.get('/', getPost)
router.get('/:id', getPostsInfo)

// export the router
export default router;