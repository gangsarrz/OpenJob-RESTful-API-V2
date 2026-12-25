const applicationService = require('../services/applicationService');
const cacheService = require('../services/cacheService');
const producerService = require('../services/producerService');
const userService = require('../services/userService');
const jobService = require('../services/jobService');

const QUEUE_NAME = 'job:applications';

const create = async (req, res, next) => {
    try {
        const application = await applicationService.addApplication(req.body);

        await cacheService.delete(
            `applications:user:${application.user_id}`,
            `applications:job:${application.job_id}`,
        );

        try {
            const [user, job] = await Promise.all([
                userService.getUserById(application.user_id),
                jobService.getJobById(application.job_id),
            ]);

            const message = JSON.stringify({
                targetEmail: user.email,
                applicationId: application.id,
                jobTitle: job.title,
                companyName: job.company_name,
                applicantName: user.name,
                applicantEmail: user.email,
                status: application.status,
            });

            await producerService.sendMessage(QUEUE_NAME, message);
        } catch (queueErr) {
            console.error('Gagal mengirim pesan ke RabbitMQ:', queueErr.message);
        }

        return res.status(201).json({
            status: 'success',
            data: application,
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
        const { userId } = req.params;
        const cacheKey = `applications:user:${userId}`;

        const cachedApplications = await cacheService.get(cacheKey);
        if (cachedApplications !== null) {
            res.set('X-Data-Source', 'cache');
            return res.status(200).json({
                status: 'success',
                data: { applications: cachedApplications },
            });
        }

        const applications = await applicationService.getApplicationsByUserId(userId);
        await cacheService.set(cacheKey, applications);

        res.set('X-Data-Source', 'database');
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
        const { jobId } = req.params;
        const cacheKey = `applications:job:${jobId}`;

        const cachedApplications = await cacheService.get(cacheKey);
        if (cachedApplications !== null) {
            res.set('X-Data-Source', 'cache');
            return res.status(200).json({
                status: 'success',
                data: { applications: cachedApplications },
            });
        }

        const applications = await applicationService.getApplicationsByJobId(jobId);
        await cacheService.set(cacheKey, applications);

        res.set('X-Data-Source', 'database');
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
        const { id } = req.params;
        const cacheKey = `application:${id}`;

        const cachedApplication = await cacheService.get(cacheKey);
        if (cachedApplication !== null) {
            res.set('X-Data-Source', 'cache');
            return res.status(200).json({
                status: 'success',
                data: cachedApplication,
            });
        }

        const application = await applicationService.getApplicationById(id);
        await cacheService.set(cacheKey, application);

        res.set('X-Data-Source', 'database');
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
        const { id } = req.params;
        const updated = await applicationService.editApplicationStatus(id, req.body);

        await cacheService.delete(
            `application:${id}`,
            `applications:user:${updated.user_id}`,
            `applications:job:${updated.job_id}`,
        );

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
        const { id } = req.params;
        const deleted = await applicationService.deleteApplicationById(id);

        await cacheService.delete(
            `application:${id}`,
            `applications:user:${deleted.user_id}`,
            `applications:job:${deleted.job_id}`,
        );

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