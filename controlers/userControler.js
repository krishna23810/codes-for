const User = require('../models/user');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.register= async(req,res) => {
    try{
        let {email, paswword ,name} = req.body;
        console.log(req.body);
        if(!email || !paswword || !name){
            return res.status(400).json({message: "Email and password are required"});
        }
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(404).json({message: "User already exists"});
        }
        const hashedPassword= bcrypt.hashSync(paswword, 10);
        name = name.trim();
        const user = new User({email, paswword: hashedPassword ,name});
        await user.save();
        return res.status(201).json({message: "User registered successfully"});
    }catch(error){
        console.error(error);
        return res.status(500).json({message: "Server error"});
    }
};

exports.login = async (req, res) => {
    try{
        const {email, paswword} = req.body;
        if(!email || !paswword){
            return res.status(400).json({message: "Email and password are required"});
        }
        const existingUser = await User.findOne({email});
        if(!existingUser){
            return res.status(404).json({message: "User dosn't exists"});
        }
        const checkPassword = bcrypt.compareSync(paswword, existingUser.paswword);
        if(!checkPassword){
            return res.status(401).json({message: "Invalid password or wrong password"});
        }
        //Access token
        const Access_token = jwt.sign({id :existingUser._id, email: existingUser.email ,name: existingUser.name ,time : Date.now()} , process.env.JTWKey, { expiresIn: '1m' });
        existingUser.Access_token = Access_token;
        //  Refresh token
        const refreshToken = jwt.sign({id :existingUser._id ,time : Date.now()}, process.env.JTWKey, { expiresIn: '7d' });
        existingUser.Refresh_token = refreshToken;

        await existingUser.save();
        existingUser.paswword = undefined;
        console.log("Login successful");
        return res.status(200).json({message: "Login successful", refreshToken ,existingUser});
    }
    catch(error){
        console.error(error);
        return res.status(500).json({message: "Server error"});
    }
};