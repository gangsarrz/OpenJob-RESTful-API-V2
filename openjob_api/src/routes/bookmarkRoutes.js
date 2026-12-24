const express = require('express');
const bookmarkController = require('../controllers/bookmarkController');
const auth = require('../middlewares/auth');

const router = express.Router();

router.get('/', auth, bookmarkController.getAll);

module.exports = router;