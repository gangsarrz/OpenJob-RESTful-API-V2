const { randomUUID } = require('crypto');
const pool = require('../db');
const NotFoundError = require('../exceptions/NotFoundError');

const addBookmark = async ({ userId, jobId }) => {
    const id = `bmk-${randomUUID()}`;

    const result = await pool.query(
        `INSERT INTO bookmarks (id, user_id, job_id)
     VALUES ($1, $2, $3)
     RETURNING id`,
        [id, userId, jobId],
    );

    return result.rows[0].id;
};

const getBookmarksByUserId = async (userId) => {
    const result = await pool.query(
        `SELECT b.id, b.user_id, b.job_id, b.created_at,
            j.company_id, j.category_id, j.title, j.description,
            j.job_type, j.experience_level, j.location_type, j.location_city,
            j.salary_min, j.salary_max, j.is_salary_visible, j.status,
            c.name AS company_name, cat.name AS category_name
     FROM bookmarks b
     JOIN jobs j ON b.job_id = j.id
     JOIN companies c ON j.company_id = c.id
     JOIN categories cat ON j.category_id = cat.id
     WHERE b.user_id = $1
     ORDER BY b.created_at DESC`,
        [userId],
    );

    return result.rows;
};

const getBookmarkById = async ({ bookmarkId, jobId, userId }) => {
    const result = await pool.query(
        `SELECT b.*, j.title AS job_title, c.name AS company_name
     FROM bookmarks b
     JOIN jobs j ON b.job_id = j.id
     JOIN companies c ON j.company_id = c.id
     WHERE b.id = $1 AND b.job_id = $2 AND b.user_id = $3`,
        [bookmarkId, jobId, userId],
    );

    if (!result.rowCount) {
        throw new NotFoundError('Bookmark tidak ditemukan');
    }

    return result.rows[0];
};

const deleteBookmark = async ({ userId, jobId }) => {
    const result = await pool.query(
        'DELETE FROM bookmarks WHERE user_id = $1 AND job_id = $2 RETURNING id',
        [userId, jobId],
    );

    if (!result.rowCount) {
        throw new NotFoundError('Bookmark gagal dihapus. Data tidak ditemukan');
    }
};

module.exports = {
    addBookmark,
    getBookmarksByUserId,
    getBookmarkById,
    deleteBookmark,
};