const jwt = require('jsonwebtoken');
const InvariantError = require('../exceptions/InvariantError');

const tokenManager = {
    generateAccessToken: (payload) => jwt.sign(
        payload,
        process.env.ACCESS_TOKEN_KEY,
        { expiresIn: '3h' },
    ),

    generateRefreshToken: (payload) => jwt.sign(
        payload,
        process.env.REFRESH_TOKEN_KEY,
    ),

    verifyRefreshToken: (refreshToken) => {
        try {
            return jwt.verify(refreshToken, process.env.REFRESH_TOKEN_KEY);
        } catch {
            throw new InvariantError('Refresh token tidak valid');
        }
    },
};

module.exports = tokenManager;