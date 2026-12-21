const Joi = require('joi');

const createApplicationSchema = Joi.object({
  user_id: Joi.string().trim().min(1).required(),
  job_id: Joi.string().trim().min(1).required(),
  status: Joi.string()
    .valid('pending', 'reviewed', 'accepted', 'rejected')
    .default('pending'),
});

const updateApplicationSchema = Joi.object({
  status: Joi.string()
    .valid('pending', 'reviewed', 'accepted', 'rejected')
    .required(),
});

module.exports = { createApplicationSchema, updateApplicationSchema };