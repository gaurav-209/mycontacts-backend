const { contants } = require("../contants");

const errorHandler = (err,req,res,nex) => {
    const statusCode = res.statusCode ? res.statusCode : 500

    switch (statusCode) {
        case contants.VALIDATION_ERROR:
            res.json({title: 'Validation Failed',msg: err.message, stackTrace: err.stack});
            break;
        case contants.NOT_FOUND:
        res.json({title: 'Not Found',msg: err.message, stackTrace: err.stack});
            break;
        case contants.UNAUTHORIZED:
        res.json({title: 'Un Authorized',msg: err.message, stackTrace: err.stack});
            break;
        case contants.FORBIDDEN:
        res.json({title: 'Forbidden',msg: err.message, stackTrace: err.stack});
            break;
        case contants.SERVER_ERROR:
        res.json({title: 'Internal Server Error',msg: err.message, stackTrace: err.stack});
            break;
        default:
            console.log("No Error. All Good !")
            break;
    }

    

}

module.exports = { errorHandler }