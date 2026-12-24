const express = require('express');
const userController = require('../controllers/userController');
const validate = require('../middlewares/validate');
const { registerUserSchema } = require('../validators/userValidator');

const router = express.Router();

router.post('/', validate(registerUserSchema), userController.create);
router.get('/:id', userController.getById);

module.exports = router;