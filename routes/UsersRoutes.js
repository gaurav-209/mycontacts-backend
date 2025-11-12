const express = require("express");
const { RegisterUser, LoginUser, CurrentUser } = require("../controllers/usersControllers");
const validateToken = require("../middleware/validateTokenHandler");
const router = express.Router();

router.post('/register',RegisterUser);

router.post('/login',LoginUser);

router.get('/current', validateToken, CurrentUser);

module.exports =router