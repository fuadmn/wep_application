const express = require('express');
const router = express.Router();
const { getUsers, getUserInfo } = require('../controllers/users') 

router.get('/', getUsers);
router.get('/:id', getUserInfo)

// export the router
module.exports = router