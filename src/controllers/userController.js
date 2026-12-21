const userService = require('../services/userService');

const create = async (req, res, next) => {
    try {
        const id = await userService.addUser(req.body);
        return res.status(201).json({
            status: 'success',
            data: { id },
        });
    } catch (err) {
        return next(err);
    }
};

const getById = async (req, res, next) => {
    try {
        const user = await userService.getUserById(req.params.id);
        return res.status(200).json({
            status: 'success',
            data: user,
        });
    } catch (err) {
        return next(err);
    }
};

module.exports = { create, getById };