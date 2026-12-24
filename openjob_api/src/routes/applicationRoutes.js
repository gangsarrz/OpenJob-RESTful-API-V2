const express = require('express');
const applicationController = require('../controllers/applicationController');
const auth = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const {
    createApplicationSchema,
    updateApplicationSchema,
} = require('../validators/applicationValidator');

const router = express.Router();

router.post('/', auth, validate(createApplicationSchema), applicationController.create);
router.get('/', auth, applicationController.getAll);
router.get('/user/:userId', auth, applicationController.getByUserId);
router.get('/job/:jobId', auth, applicationController.getByJobId);
router.get('/:id', auth, applicationController.getById);
router.put('/:id', auth, validate(updateApplicationSchema), applicationController.update);
router.delete('/:id', auth, applicationController.remove);

module.exports = router;