const { randomUUID } = require('crypto');
const pool = require('../db');
const NotFoundError = require('../exceptions/NotFoundError');

const addCompany = async ({ name, location, description = null }) => {
    const id = `comp-${randomUUID()}`;

    const result = await pool.query(
        `INSERT INTO companies (id, name, location, description)
     VALUES ($1, $2, $3, $4)
     RETURNING id`,
        [id, name, location, description],
    );

    return result.rows[0].id;
};

const getCompanies = async () => {
    const result = await pool.query(
        'SELECT id, name, location, description, created_at, updated_at FROM companies ORDER BY created_at DESC',
    );

    return result.rows;
};

const getCompanyById = async (id) => {
    const result = await pool.query(
        'SELECT id, name, location, description, created_at, updated_at FROM companies WHERE id = $1',
        [id],
    );

    if (!result.rowCount) {
        throw new NotFoundError('Company tidak ditemukan');
    }

    return result.rows[0];
};

const editCompanyById = async (id, { name, location, description }) => {
    const result = await pool.query(
        `UPDATE companies
     SET name = $1, location = $2, description = COALESCE($3, description), updated_at = CURRENT_TIMESTAMP
     WHERE id = $4
     RETURNING id`,
        [name, location, description ?? null, id],
    );

    if (!result.rowCount) {
        throw new NotFoundError('Gagal memperbarui company. Id tidak ditemukan');
    }
};

const deleteCompanyById = async (id) => {
    const result = await pool.query(
        'DELETE FROM companies WHERE id = $1 RETURNING id',
        [id],
    );

    if (!result.rowCount) {
        throw new NotFoundError('Company gagal dihapus. Id tidak ditemukan');
    }
};

module.exports = {
    addCompany,
    getCompanies,
    getCompanyById,
    editCompanyById,
    deleteCompanyById,
};
