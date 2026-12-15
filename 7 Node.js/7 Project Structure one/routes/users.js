const express = require('express');
const router = express.Router();
const { getUsers } = require('../controllers/users') 
router.get('/', getUsers);

// export the router
module.exports = router