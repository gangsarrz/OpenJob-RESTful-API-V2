const express = require('express');
const categoryController = require('../controllers/categoryController');
const auth = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const { categorySchema } = require('../validators/categoryValidator');

const router = express.Router();

router.post('/', auth, validate(categorySchema), categoryController.create);
router.get('/', categoryController.getAll);
router.get('/:id', categoryController.getById);
router.put('/:id', auth, validate(categorySchema), categoryController.update);
router.delete('/:id', auth, categoryController.remove);

module.exports = router;