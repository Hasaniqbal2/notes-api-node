// Centralized error handler — catches any error passed via next(err)
function errorHandler(err, req, res, next) {
    console.error(err.stack)

    const statusCode = err.statusCode || 500
    const message = err.message || 'Internal Server Error'

    res.status(statusCode).json({
        success: false,
        message
    })
}

module.exports = errorHandler