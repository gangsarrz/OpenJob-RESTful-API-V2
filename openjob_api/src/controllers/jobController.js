const jobService = require('../services/jobService');

const create = async (req, res, next) => {
    try {
        const id = await jobService.addJob({
            ...req.body,
            user_id: req.user.id,
        });
        return res.status(201).json({
            status: 'success',
            data: { id },
        });
    } catch (err) {
        return next(err);
    }
};

const getAll = async (req, res, next) => {
    try {
        const { title } = req.query;
        const companyName = req.query['company-name'];
        const jobs = await jobService.getJobs({ title, companyName });

        return res.status(200).json({
            status: 'success',
            data: { jobs },
        });
    } catch (err) {
        return next(err);
    }
};

const getByCompanyId = async (req, res, next) => {
    try {
        const jobs = await jobService.getJobsByCompanyId(req.params.companyId);
        return res.status(200).json({
            status: 'success',
            data: { jobs },
        });
    } catch (err) {
        return next(err);
    }
};

const getByCategoryId = async (req, res, next) => {
    try {
        const jobs = await jobService.getJobsByCategoryId(req.params.categoryId);
        return res.status(200).json({
            status: 'success',
            data: { jobs },
        });
    } catch (err) {
        return next(err);
    }
};

const getById = async (req, res, next) => {
    try {
        const job = await jobService.getJobById(req.params.id);
        return res.status(200).json({
            status: 'success',
            data: job,
        });
    } catch (err) {
        return next(err);
    }
};

const update = async (req, res, next) => {
    try {
        await jobService.editJobById(req.params.id, req.body);
        return res.status(200).json({
            status: 'success',
            message: 'Job berhasil diperbarui',
        });
    } catch (err) {
        return next(err);
    }
};

const remove = async (req, res, next) => {
    try {
        await jobService.deleteJobById(req.params.id);
        return res.status(200).json({
            status: 'success',
            message: 'Job berhasil dihapus',
        });
    } catch (err) {
        return next(err);
    }
};

module.exports = {
    create,
    getAll,
    getByCompanyId,
    getByCategoryId,
    getById,
    update,
    remove,
};