const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const User = require('../models/UserSchema')
require('dotenv').config()

const register = async (req, res) => {
    try {
        console.log('Request Body:', req.body)
        const { name, email, password } = req.body || {}

        if (!name || !email || !password) {
            return res.status(400).json({ 
                message: 'Validation failed', 
                missing: { 
                    name: !name, 
                    email: !email, 
                    password: !password 
                },
                receivedBody: req.body 
            })
        }

        const existingUser = await User.findOne({ email })

        if (existingUser) {
            return res
                .status(400)
                .json({
                    message: 'User exists'
                })
        }
        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = new User({
            name,
            email,
            password: hashedPassword
        })
        await newUser.save()
        res.status(201)
            .json({
                message: 'User registered'
            })
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}


const login = async(req,res) => {
    const {email, password} = req.body || {}
    const existingUser = await User.findOne({email})
    const jwt_key = process.env.JWT_SECRET

    if(!existingUser){
        return res
            .status(400)
            .json({
                message:'Register User'
            })
    }


    const isMatch = await bcrypt.compare(password, existingUser.password)
    if(!isMatch){
        return res
            .status(400)
            .json({
                message: 'Check email or password'
            })
    }
    const token =
        jwt.sign(

        {
        id:existingUser._id
        },
        jwt_key,

        {
        expiresIn:'1d'
        }

        );
    
    res.status(200)
        .json({
            message:'Login Successful',
            token
        })
}


const profile = async (req, res) => {
    try {
        res.json(req.user);
    } catch (error) {
        res.status(500).json({ message: "Server error", error: error.message })
    }
}

module.exports = {
    register,
    login,
    profile
}
