const multer = require('multer');
const ClientError = require('../exceptions/ClientError');

// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
    if (err instanceof ClientError) {
        return res.status(err.statusCode).json({
            status: 'failed',
            message: err.message,
        });
    }

    if (err instanceof multer.MulterError) {
        const statusCode = err.code === 'LIMIT_FILE_SIZE' ? 413 : 400;
        return res.status(statusCode).json({
            status: 'failed',
            message: err.code === 'LIMIT_FILE_SIZE'
                ? 'Ukuran berkas melebihi batas maksimal yang diizinkan'
                : err.message,
        });
    }

    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({
            status: 'failed',
            message: 'Format JSON tidak valid',
        });
    }

    if (err.code === '23505') {
        return res.status(400).json({
            status: 'failed',
            message: 'Data sudah ada (duplikat)',
        });
    }

    if (err.code === '23503') {
        return res.status(400).json({
            status: 'failed',
            message: 'Referensi data terkait tidak ditemukan',
        });
    }

    if (err.statusCode) {
        return res.status(err.statusCode).json({
            status: 'failed',
            message: err.message,
        });
    }

    console.error(err);
    return res.status(500).json({
        status: 'failed',
        message: 'Terjadi kesalahan pada server',
    });
};

module.exports = errorHandler;