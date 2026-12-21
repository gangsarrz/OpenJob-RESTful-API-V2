const applicationService = require('../services/applicationService');

const create = async (req, res, next) => {
    try {
        const id = await applicationService.addApplication(req.body);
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
        const applications = await applicationService.getApplications();
        return res.status(200).json({
            status: 'success',
            data: { applications },
        });
    } catch (err) {
        return next(err);
    }
};

const getByUserId = async (req, res, next) => {
    try {
        const applications = await applicationService.getApplicationsByUserId(req.params.userId);
        return res.status(200).json({
            status: 'success',
            data: { applications },
        });
    } catch (err) {
        return next(err);
    }
};

const getByJobId = async (req, res, next) => {
    try {
        const applications = await applicationService.getApplicationsByJobId(req.params.jobId);
        return res.status(200).json({
            status: 'success',
            data: { applications },
        });
    } catch (err) {
        return next(err);
    }
};

const getById = async (req, res, next) => {
    try {
        const application = await applicationService.getApplicationById(req.params.id);
        return res.status(200).json({
            status: 'success',
            data: application,
        });
    } catch (err) {
        return next(err);
    }
};

const update = async (req, res, next) => {
    try {
        await applicationService.editApplicationStatus(req.params.id, req.body);
        return res.status(200).json({
            status: 'success',
            message: 'Status application berhasil diperbarui',
        });
    } catch (err) {
        return next(err);
    }
};

const remove = async (req, res, next) => {
    try {
        await applicationService.deleteApplicationById(req.params.id);
        return res.status(200).json({
            status: 'success',
            message: 'Application berhasil dihapus',
        });
    } catch (err) {
        return next(err);
    }
};

module.exports = {
    create,
    getAll,
    getByUserId,
    getByJobId,
    getById,
    update,
    remove,
};