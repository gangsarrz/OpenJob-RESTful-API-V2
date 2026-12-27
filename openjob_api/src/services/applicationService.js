const { randomUUID } = require('crypto');
const pool = require('../db');
const NotFoundError = require('../exceptions/NotFoundError');

const addApplication = async ({ user_id, job_id, status = 'pending' }) => {
    const id = `app-${randomUUID()}`;

    const result = await pool.query(
        `INSERT INTO applications (id, user_id, job_id, status)
     VALUES ($1, $2, $3, $4)
     RETURNING id, user_id, job_id, status`,
        [id, user_id, job_id, status],
    );

    return result.rows[0];
};

const getApplications = async () => {
    const result = await pool.query(
        `SELECT a.id, a.user_id, a.job_id, a.status, a.created_at,
            u.name AS user_name, u.email AS user_email,
            j.title AS job_title, j.job_type, j.location_type, j.location_city,
            c.name AS company_name, cat.name AS category_name
     FROM applications a
     JOIN users u ON a.user_id = u.id
     JOIN jobs j ON a.job_id = j.id
     JOIN companies c ON j.company_id = c.id
     JOIN categories cat ON j.category_id = cat.id
     ORDER BY a.created_at DESC`,
    );

    return result.rows;
};

const getApplicationById = async (id) => {
    const result = await pool.query(
        `SELECT a.*, j.title AS job_title, c.name AS company_name
     FROM applications a
     JOIN jobs j ON a.job_id = j.id
     JOIN companies c ON j.company_id = c.id
     WHERE a.id = $1`,
        [id],
    );

    if (!result.rowCount) {
        throw new NotFoundError('Application tidak ditemukan');
    }

    return result.rows[0];
};

const getApplicationsByUserId = async (userId) => {
    const result = await pool.query(
        `SELECT a.id, a.user_id, a.job_id, a.status, a.created_at,
            a.created_at AS updated_at,
            j.title AS job_title, j.description AS job_description,
            j.job_type, j.experience_level, j.location_type, j.location_city,
            j.salary_min, j.salary_max, c.name AS company_name
     FROM applications a
     JOIN jobs j ON a.job_id = j.id
     JOIN companies c ON j.company_id = c.id
     WHERE a.user_id = $1
     ORDER BY a.created_at DESC`,
        [userId],
    );

    return result.rows;
};

const getApplicationsByJobId = async (jobId) => {
    const result = await pool.query(
        `SELECT a.*, j.title AS job_title, c.name AS company_name
     FROM applications a
     JOIN jobs j ON a.job_id = j.id
     JOIN companies c ON j.company_id = c.id
     WHERE a.job_id = $1
     ORDER BY a.created_at DESC`,
        [jobId],
    );

    return result.rows;
};

const editApplicationStatus = async (id, { status }) => {
    const result = await pool.query(
        `UPDATE applications
     SET status = $1
     WHERE id = $2
     RETURNING id, user_id, job_id`,
        [status, id],
    );

    if (!result.rowCount) {
        throw new NotFoundError('Gagal memperbarui status application. Id tidak ditemukan');
    }

    return result.rows[0];
};

const deleteApplicationById = async (id) => {
    const result = await pool.query(
        'DELETE FROM applications WHERE id = $1 RETURNING id, user_id, job_id',
        [id],
    );

    if (!result.rowCount) {
        throw new NotFoundError('Application gagal dihapus. Id tidak ditemukan');
    }

    return result.rows[0];
};

module.exports = {
    addApplication,
    getApplications,
    getApplicationById,
    getApplicationsByUserId,
    getApplicationsByJobId,
    editApplicationStatus,
    deleteApplicationById,
};