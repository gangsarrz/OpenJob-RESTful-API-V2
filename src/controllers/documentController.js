const fs = require('fs');
const path = require('path');
const documentService = require('../services/documentService');
const ClientError = require('../exceptions/ClientError');
const { UPLOAD_DIR } = require('../middlewares/uploadDocument');

const uploadDocument = async (req, res, next) => {
    try {
        if (!req.file) {
            throw new ClientError('File is required. Only PDF files are allowed.', 400);
        }

        const relativePath = path
            .join('uploads', 'documents', req.file.filename)
            .replace(/\\/g, '/');

        const document = await documentService.addDocument({
            userId: req.user.id,
            originalName: req.file.originalname,
            filename: req.file.filename,
            filePath: relativePath,
            mimeType: req.file.mimetype,
            size: req.file.size,
        });

        return res.status(201).json({
            status: 'success',
            message: 'Dokumen berhasil diunggah',
            data: {
                documentId: document.id,
                filename: document.filename,
                originalName: document.original_name,
                size: Number(document.size),
                filePath: document.file_path,
                fileUrl: `/documents/${document.id}`,
            },
        });
    } catch (error) {
        if (req.file && req.file.path && fs.existsSync(req.file.path)) {
            fs.unlink(req.file.path, () => {});
        }
        return next(error);
    }
};

const getAllDocuments = async (req, res, next) => {
    try {
        const rows = await documentService.getAllDocuments();
        const documents = rows.map((doc) => ({
            documentId: doc.id,
            userId: doc.user_id,
            filename: doc.filename,
            originalName: doc.original_name,
            filePath: doc.file_path,
            mimeType: doc.mime_type,
            size: Number(doc.size),
            fileUrl: `/documents/${doc.id}`,
            createdAt: doc.created_at,
        }));

        return res.status(200).json({
            status: 'success',
            data: {
                documents,
            },
        });
    } catch (error) {
        return next(error);
    }
};

const getDocumentFile = async (req, res, next) => {
    try {
        const { id } = req.params;
        const document = await documentService.getDocumentById(id);

        const absolutePath = path.resolve(UPLOAD_DIR, path.basename(document.file_path));
        if (!fs.existsSync(absolutePath)) {
            throw new ClientError('Berkas fisik dokumen tidak ditemukan di server', 404);
        }

        const safeName = path
            .basename(document.original_name)
            .replace(/["\r\n]/g, '');

        res.setHeader('Content-Type', document.mime_type || 'application/pdf');
        res.setHeader('Content-Disposition', `inline; filename="${safeName}"`);

        return res.sendFile(absolutePath, (err) => {
            if (err && !res.headersSent) {
                next(err);
            }
        });
    } catch (error) {
        return next(error);
    }
};

const deleteDocument = async (req, res, next) => {
    try {
        const { id } = req.params;
        const document = await documentService.getDocumentById(id);

        if (document.user_id && document.user_id !== req.user.id) {
            throw new ClientError('Anda tidak memiliki akses untuk menghapus dokumen ini', 403);
        }

        await documentService.deleteDocumentById(id);

        const absolutePath = path.resolve(UPLOAD_DIR, path.basename(document.file_path));
        if (fs.existsSync(absolutePath)) {
            fs.unlink(absolutePath, () => {});
        }

        return res.status(200).json({
            status: 'success',
            message: 'Dokumen berhasil dihapus',
        });
    } catch (error) {
        return next(error);
    }
};

module.exports = {
    uploadDocument,
    getAllDocuments,
    getDocumentFile,
    deleteDocument,
};