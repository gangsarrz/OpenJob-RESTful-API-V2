const express = require('express');
const companyController = require('../controllers/companyController');
const auth = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const { companySchema } = require('../validators/companyValidator');

const router = express.Router();

router.post('/', auth, validate(companySchema), companyController.create);
router.get('/', companyController.getAll);
router.get('/:id', companyController.getById);
router.put('/:id', auth, validate(companySchema), companyController.update);
router.delete('/:id', auth, companyController.remove);

module.exports = router;