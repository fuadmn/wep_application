const express = require('express');
const { getPost, getPostsInfo } = require('../controllers/post');
const router = express.Router();

router.get('/', getPost)
router.get('/:id', getPostsInfo)

// export the router
module.exports = router