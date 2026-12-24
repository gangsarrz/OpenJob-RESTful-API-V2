const pool = require('../db');
const InvariantError = require('../exceptions/InvariantError');

const addRefreshToken = async (token) => {
    await pool.query('INSERT INTO authentications (token) VALUES ($1)', [token]);
};

const verifyRefreshToken = async (token) => {
    const result = await pool.query(
        'SELECT token FROM authentications WHERE token = $1',
        [token],
    );

    if (!result.rowCount) {
        throw new InvariantError('Refresh token tidak valid');
    }
};

const deleteRefreshToken = async (token) => {
    await pool.query('DELETE FROM authentications WHERE token = $1', [token]);
};

module.exports = {
    addRefreshToken,
    verifyRefreshToken,
    deleteRefreshToken,
};