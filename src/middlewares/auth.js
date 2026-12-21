const jwt = require('jsonwebtoken');
const AuthenticationError = require('../exceptions/AuthenticationError');

const auth = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return next(new AuthenticationError('Token autentikasi tidak ditemukan'));
    }

    const token = authHeader.split(' ')[1];

    try {
        const payload = jwt.verify(token, process.env.ACCESS_TOKEN_KEY);
        req.user = { id: payload.id };
        return next();
    } catch {
        return next(new AuthenticationError('Token autentikasi tidak valid'));
    }
};

module.exports = auth;