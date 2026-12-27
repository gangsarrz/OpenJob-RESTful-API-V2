const express = require('express');
const jobController = require('../controllers/jobController');
const bookmarkController = require('../controllers/bookmarkController');
const auth = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const { jobSchema, updateJobSchema } = require('../validators/jobValidator');

const router = express.Router();

router.post('/', auth, validate(jobSchema), jobController.create);
router.get('/', jobController.getAll);
router.get('/company/:companyId', jobController.getByCompanyId);
router.get('/category/:categoryId', jobController.getByCategoryId);

router.post('/:jobId/bookmark', auth, bookmarkController.create);
router.get('/:jobId/bookmark/:bookmarkId', auth, bookmarkController.getById);
router.delete('/:jobId/bookmark', auth, bookmarkController.remove);

router.get('/:id', jobController.getById);
router.put('/:id', auth, validate(updateJobSchema), jobController.update);
router.delete('/:id', auth, jobController.remove);

module.exports = router;