const InvariantError = require('../exceptions/InvariantError');

const validate = (schema) => (req, res, next) => {
    const { error, value } = schema.validate(req.body, { abortEarly: true });

    if (error) {
        return next(new InvariantError(error.details[0].message));
    }

    req.body = value;
    return next();
};

module.exports = validate;