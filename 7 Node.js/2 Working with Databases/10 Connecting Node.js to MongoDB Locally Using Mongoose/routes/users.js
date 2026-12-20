const express = require('express');
const router = express.Router();
const { getUsers, getUserInfo, createUser } = require('../controllers/users') 

router.get('/', getUsers);
router.get('/:id', getUserInfo)
router.post('/create', createUser)

// export the router
module.exports = router