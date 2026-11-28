const asyncHandler = require('express-async-handler');
const bcrypt = require('bcrypt')
const User =  require('../models/userModels');
const jwt = require("jsonwebtoken");

//@des Register auser
//@route POST /api/users/register
//@access public
const RegisterUser = asyncHandler(async (req,res) => {
    const { username, email, password } = req.body;

    if(!username || !email || !password) {
        res.status(400);
        throw new Error("All fields are mandatory");
    }

    if(String(password).length < 8){
        res.status(400);
        throw new Error("Password must be at least 8 characters");
    }

    const userAvailable = await User.findOne({ email });

    if(userAvailable){
         res.status(400);
        throw new Error("User already registered");
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await User.create({
        username, 
        email, 
        password: hashedPassword,
    })

    if(user){
        res.status(200).json({
            msg:"user created successfully",
            _id: user.id,
            email: user.email
        })
    }else{
        res.status(400);
        throw new Error("User data is not valid")
    }
});

//@des Login auser
//@route POST /api/users/login
//@access public
const LoginUser = asyncHandler(async (req,res) => {
       const { email, password } = req.body;

    if(!email || !password) {
        res.status(400);
        throw new Error("All fields are mandatory");
    }

    const user = await User.findOne({ email })

    if(user && (await bcrypt.compare(password, user.password))){
        const accessToken = jwt.sign({
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
            }
        },process.env.ACCESS_TOKEN_SECERET,
        { expiresIn: '8h' }
    )

        res.status(200).json({accessToken})
    }else{
        res.status(401)
        throw new Error("email or password is not valid")
    }
});

//@des Current auser
//@route GET /api/users/current
//@access private
const CurrentUser = asyncHandler((req,res) => {
    res.json({
        msg: "Current user information",
        user :req.user
    });
});

module.exports ={ RegisterUser , CurrentUser, LoginUser }