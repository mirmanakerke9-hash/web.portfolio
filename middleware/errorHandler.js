
const errorHandler = (err, req, res, next) => {
    console.error(err.message);

    const statusCode = err.status || 500;

    return res.status(statusCode).json({
        error: statusCode === 500
            ? 'Internal Server Error'
            : err.message
    });
};

module.exports = errorHandler;
