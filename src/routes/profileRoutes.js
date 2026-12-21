const express = require('express');
const profileController = require('../controllers/profileController');
const auth = require('../middlewares/auth');

const router = express.Router();

router.get('/', auth, profileController.getProfile);
router.get('/applications', auth, profileController.getApplications);
router.get('/bookmarks', auth, profileController.getBookmarks);

module.exports = router;