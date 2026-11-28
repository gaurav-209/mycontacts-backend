const asynchandler = require('express-async-handler')
const jwt = require("jsonwebtoken")

// Requires "Authorization: Bearer <token>". Missing or invalid tokens get a 401 (instead of hanging or crashing the server).
const validateToken = asynchandler(async (req, res, next) => {
    const authHeader = req.headers.authorization;
    const token = authHeader?.startsWith("Bearer ") ? authHeader.split(" ")[1] : null;

    if (!token) {
        res.status(401);
        throw new Error("User is not authorised or token is missing");
    }

    try {
        req.user = jwt.verify(token, process.env.ACCESS_TOKEN_SECERET).user;
    } catch {
        res.status(401);
        throw new Error("User is not authorised");
    }
    next();
});

module.exports = validateToken
