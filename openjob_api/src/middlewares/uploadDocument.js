const fs = require('fs');
const path = require('path');
const multer = require('multer');

// Folder penyimpanan berkas PDF di luar src/
const UPLOAD_DIR = path.resolve(__dirname, '../../uploads/documents');

if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (_req, _file, cb) => {
        cb(null, UPLOAD_DIR);
    },
    filename: (_req, file, cb) => {
        const ext = path.extname(file.originalname).toLowerCase() || '.pdf';
        const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
        cb(null, uniqueName);
    },
});

const fileFilter = (_req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
        return cb(null, true);
    }

    const error = new Error('Format berkas tidak valid. Hanya file PDF yang diperbolehkan.');
    error.statusCode = 400;
    return cb(error, false);
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        // Sesuaikan angka ini dengan batas ukuran pasti di rubrik Kriteria 1
        fileSize: 5 * 1024 * 1024, // placeholder: 5 MB
    },
});

module.exports = { upload, UPLOAD_DIR };