const express = require('express');
const auth = require('../middlewares/auth');
const { upload } = require('../middlewares/uploadDocument');
const documentController = require('../controllers/documentController');

const router = express.Router();

router.post('/', auth, upload.single('document'), documentController.uploadDocument);
router.get('/', documentController.getAllDocuments);
router.get('/:id', documentController.getDocumentFile);
router.delete('/:id', auth, documentController.deleteDocument);

module.exports = router;