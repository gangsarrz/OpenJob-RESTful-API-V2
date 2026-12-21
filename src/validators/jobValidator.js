const Joi = require('joi');

const jobSchema = Joi.object({
    company_id: Joi.string().trim().min(1).required(),
    category_id: Joi.string().trim().min(1).required(),
    title: Joi.string().trim().min(1).required(),
    description: Joi.string().trim().min(1).required(),
    job_type: Joi.string().trim().min(1).required(),
    experience_level: Joi.string().trim().min(1).required(),
    location_type: Joi.string().trim().min(1).required(),
    location_city: Joi.string().allow('', null).optional(),
    salary_min: Joi.number().integer().min(0).allow(null).optional(),
    salary_max: Joi.number().integer().min(0).allow(null).optional(),
    is_salary_visible: Joi.boolean().default(true),
    status: Joi.string().valid('open', 'close', 'closed').default('open'),
});

module.exports = { jobSchema };