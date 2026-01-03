const User = require('../models/user');
const jwt = require('jsonwebtoken');


exports.checker = async (req, res) => {
    try {
        console.log("Checker called");
        const token = req.header('Authorization').replace('Bearer ', '');
        console.log("Token:", token);
        if (!token) {
            return res.status(400).json({ message: "No token provided" });
        }
            const decoded = jwt.verify(token, process.env.JTWKey);

            const existingUser = await User.findById({ _id: decoded.id });

            console.log(existingUser);
            if (!existingUser) {
                return res.status(404).json({ message: "User not found" });
            }

            const accessToken = existingUser.Access_token;
            try{
                const decodedAccess = jwt.verify(accessToken, process.env.JTWKey);

            }catch(err){
                console.error("Access token verification error:", err.message);
                return res.status(401).json({ message: "Token expired" });
            }
            return res.status(200).json({ message: "valid Token " });
            
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error" });
    }
};