const express = require('express');
const router = express.Router();                        // waxa u kalhagaa router
const { getUsers } = require('../controllers/users') 
router.get('/', getUsers);

// export the router
module.exports = router