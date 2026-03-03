const userModel = require('../models/user.model.js');
const crypto = require('crypto');
const jwt = require('jsonwebtoken');


async function registerController (req, res) {
    const { email, username, password, bio, profileImage } = req.body;

    // const isUserExistsByEmail = await userModel.findOne({ email });

    // if (isUserExistsByEmail) {
    //     return res.status(409).json({ message: 'User with this email already exists' });
    // }

    // const isUserExistsByUsername = await userModel.findOne({ username });

    // if (isUserExistsByUsername) {
    //     return res.status(409).json({ message: 'User with this username already exists' });
    // }
    const isUserAlreadyExists = await userModel.findOne({
        $or: [
            { email },
            { username }
        ]
    });

    if(isUserAlreadyExists) {
        return res.status(409).json({ message: 'Useralready exists' + 
            (isUserAlreadyExists.email == email ? 'Email already exists' : 'Username already exists') });
    }

    const hash = crypto.createHash('sha256').update(password).digest('hex');

    const user = await userModel.create({
        username,
        email,
        bio,
        profileImage,
        password: hash
    })

    const token = jwt.sign({
        // user ka data hona chahiye
        //data unique hona chaiye
        id: user._id,
    }, process.env.JWT_SECRET,{expiresIn: '1d'});

    res.cookie("token", token)

    res.status(201).json({
        message: 'User registered successfully',
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            bio: user.bio,
            profileImage: user.profileImage
        },
    })
}

async function loginController(req, res) {
    const { username, email, password } = req.body;

    // username password
    // email password
    // { username:a,email:undefined,password:test } = req.body
    // { username:undefined,email:test@test.com,password:test } = req.body

    const user = await userModel.findOne({
        $or: [
            // conditions
            { 
                email: email 
            },
            {
                username: username 
            }
        ]
    })

    if(!user){
        return res.status(404).json({
            message: 'User not found'
        })
    }

    const hash = crypto.createHash('sha256').update(password).digest('hex');

    const isPasswordValid = hash === user.password;

    if(!isPasswordValid){
        return res.status(401).json({
            message: 'Invalid password'
        })
    }

    const token = jwt.sign({
        id: user._id,
    }, process.env.JWT_SECRET,{expiresIn: '1d'});

    res.cookie("token", token)

    res.status(200).json({
        message: "User LoggedIn Succesfully",
        user: {
            username: user.username,
            email: user.email,
            bio: user.bio,
            profileImage: user.profileImage
        }

    })

}

module.exports = {
    registerController,
    loginController
}