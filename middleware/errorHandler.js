const { contants } = require("../contants");

const TITLES = {
    [contants.VALIDATION_ERROR]: 'Validation Failed',
    [contants.UNAUTHORIZED]: 'Un Authorized',
    [contants.FORBIDDEN]: 'Forbidden',
    [contants.NOT_FOUND]: 'Not Found',
    [contants.SERVER_ERROR]: 'Internal Server Error',
};

// Always answers: an error thrown without a status (e.g. a bad id, a DB error) becomes a 500.
// Stack traces are only sent outside production (set NODE_ENV=production on Render).
const errorHandler = (err, req, res, next) => {
    const statusCode = res.statusCode >= 400 ? res.statusCode : contants.SERVER_ERROR;
    res.status(statusCode).json({
        title: TITLES[statusCode] || 'Error',
        msg: err.message,
        ...(process.env.NODE_ENV !== 'production' && { stackTrace: err.stack }),
    });
};

module.exports = { errorHandler };
