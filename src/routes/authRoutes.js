const express = require('express');
const authController = require('../controllers/authController');
const validate = require('../middlewares/validate');
const authMiddleware = require('../middlewares/auth'); // <-- sesuaikan dengan import di route lain
const { loginSchema, refreshTokenSchema } = require('../validators/authValidator');

const router = express.Router();

router.post('/', validate(loginSchema), authController.login);
router.put('/', validate(refreshTokenSchema), authController.refresh);
router.delete('/', authMiddleware, validate(refreshTokenSchema), authController.logout);

module.exports = router;