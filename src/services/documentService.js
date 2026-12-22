const crypto = require('crypto');
const pool = require('../db');
const ClientError = require('../exceptions/ClientError');

const addDocument = async ({
    userId,
    originalName,
    filename,
    filePath,
    mimeType,
    size,
}) => {
    const id = `doc-${crypto.randomUUID()}`;
    const query = {
        text: `
            INSERT INTO documents (id, user_id, original_name, filename, file_path, mime_type, size)
            VALUES ($1, $2, $3, $4, $5, $6, $7)
            RETURNING id, user_id, original_name, filename, file_path, mime_type, size, created_at
        `,
        values: [id, userId, originalName, filename, filePath, mimeType, size],
    };

    const result = await pool.query(query);
    return result.rows[0];
};

const getAllDocuments = async () => {
    const result = await pool.query(`
        SELECT id, user_id, original_name, filename, file_path, mime_type, size, created_at
        FROM documents
        ORDER BY created_at DESC
    `);

    return result.rows;
};

const getDocumentById = async (id) => {
    const query = {
        text: `
            SELECT id, user_id, original_name, filename, file_path, mime_type, size, created_at
            FROM documents
            WHERE id = $1
        `,
        values: [id],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
        throw new ClientError('Dokumen tidak ditemukan', 404);
    }

    return result.rows[0];
};

const deleteDocumentById = async (id) => {
    const query = {
        text: 'DELETE FROM documents WHERE id = $1 RETURNING id, file_path',
        values: [id],
    };

    const result = await pool.query(query);
    if (!result.rows.length) {
        throw new ClientError('Dokumen tidak ditemukan', 404);
    }

    return result.rows[0];
};

module.exports = {
    addDocument,
    getAllDocuments,
    getDocumentById,
    deleteDocumentById,
};