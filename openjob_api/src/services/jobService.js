const { randomUUID } = require('crypto');
const pool = require('../db');
const NotFoundError = require('../exceptions/NotFoundError');

const addJob = async ({
    user_id = null,
    company_id,
    category_id,
    title,
    description,
    job_type,
    experience_level,
    location_type,
    location_city = null,
    salary_min = null,
    salary_max = null,
    is_salary_visible = true,
    status = 'open',
}) => {
    const id = `job-${randomUUID()}`;

    const result = await pool.query(
        `INSERT INTO jobs (
      id, user_id, company_id, category_id, title, description,
      job_type, experience_level, location_type, location_city,
      salary_min, salary_max, is_salary_visible, status
    )
    VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
    RETURNING id`,
        [
            id,
            user_id,
            company_id,
            category_id,
            title,
            description,
            job_type,
            experience_level,
            location_type,
            location_city,
            salary_min,
            salary_max,
            is_salary_visible,
            status,
        ],
    );

    return result.rows[0].id;
};

const getJobs = async ({ title, companyName }) => {
    const conditions = [];
    const values = [];

    if (title && title.trim() !== '') {
        values.push(`%${title.trim()}%`);
        conditions.push(`j.title ILIKE $${values.length}`);
    }

    if (companyName && companyName.trim() !== '') {
        values.push(`%${companyName.trim()}%`);
        conditions.push(`c.name ILIKE $${values.length}`);
    }

    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const result = await pool.query(
        `SELECT j.id, j.title, j.job_type, j.experience_level, j.location_type,
            j.location_city, j.salary_min, j.salary_max, j.is_salary_visible,
            j.status, j.created_at, c.name AS company_name, cat.name AS category_name
     FROM jobs j
     JOIN companies c ON j.company_id = c.id
     JOIN categories cat ON j.category_id = cat.id
     ${whereClause}
     ORDER BY j.created_at DESC`,
        values,
    );

    return result.rows;
};

const getJobsByCompanyId = async (companyId) => {
    const result = await pool.query(
        `SELECT j.*, c.name AS company_name, cat.name AS category_name
     FROM jobs j
     JOIN companies c ON j.company_id = c.id
     JOIN categories cat ON j.category_id = cat.id
     WHERE j.company_id = $1
     ORDER BY j.created_at DESC`,
        [companyId],
    );

    return result.rows;
};

const getJobsByCategoryId = async (categoryId) => {
    const result = await pool.query(
        `SELECT j.*, c.name AS company_name, cat.name AS category_name
     FROM jobs j
     JOIN companies c ON j.company_id = c.id
     JOIN categories cat ON j.category_id = cat.id
     WHERE j.category_id = $1
     ORDER BY j.created_at DESC`,
        [categoryId],
    );

    return result.rows;
};

const getJobById = async (id) => {
    const result = await pool.query(
        `SELECT j.*, c.name AS company_name, cat.name AS category_name
     FROM jobs j
     JOIN companies c ON j.company_id = c.id
     JOIN categories cat ON j.category_id = cat.id
     WHERE j.id = $1`,
        [id],
    );

    if (!result.rowCount) {
        throw new NotFoundError('Job tidak ditemukan');
    }

    return result.rows[0];
};

const editJobById = async (
    id,
    {
        company_id,
        category_id,
        title,
        description,
        job_type,
        experience_level,
        location_type,
        location_city,
        salary_min,
        salary_max,
        is_salary_visible,
        status,
    },
) => {
    const result = await pool.query(
        `UPDATE jobs
     SET company_id = COALESCE($1, company_id),
         category_id = COALESCE($2, category_id),
         title = COALESCE($3, title),
         description = COALESCE($4, description),
         job_type = COALESCE($5, job_type),
         experience_level = COALESCE($6, experience_level),
         location_type = COALESCE($7, location_type),
         location_city = COALESCE($8, location_city),
         salary_min = COALESCE($9, salary_min),
         salary_max = COALESCE($10, salary_max),
         is_salary_visible = COALESCE($11, is_salary_visible),
         status = COALESCE($12, status)
     WHERE id = $13
     RETURNING id`,
        [
            company_id ?? null,
            category_id ?? null,
            title ?? null,
            description ?? null,
            job_type ?? null,
            experience_level ?? null,
            location_type ?? null,
            location_city ?? null,
            salary_min ?? null,
            salary_max ?? null,
            is_salary_visible ?? null,
            status ?? null,
            id,
        ],
    );

    if (!result.rowCount) {
        throw new NotFoundError('Gagal memperbarui job. Id tidak ditemukan');
    }
};

const deleteJobById = async (id) => {
    const result = await pool.query(
        'DELETE FROM jobs WHERE id = $1 RETURNING id',
        [id],
    );

    if (!result.rowCount) {
        throw new NotFoundError('Job gagal dihapus. Id tidak ditemukan');
    }
};

module.exports = {
    addJob,
    getJobs,
    getJobsByCompanyId,
    getJobsByCategoryId,
    getJobById,
    editJobById,
    deleteJobById,
};