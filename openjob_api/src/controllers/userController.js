const userService = require('../services/userService');
const cacheService = require('../services/cacheService');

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
        const { id } = req.params;
        const cacheKey = `user:${id}`;

        const cachedUser = await cacheService.get(cacheKey);
        if (cachedUser) {
            res.set('X-Data-Source', 'cache');
            return res.status(200).json({
                status: 'success',
                data: cachedUser,
            });
        }

        const user = await userService.getUserById(id);
        await cacheService.set(cacheKey, user);

        res.set('X-Data-Source', 'database');
        return res.status(200).json({
            status: 'success',
            data: user,
        });
    } catch (err) {
        return next(err);
    }
};

module.exports = { create, getById };