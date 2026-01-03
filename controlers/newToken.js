const User = require('../models/user');

const jwt = require('jsonwebtoken');

exports.newToken = async (req, res) => {
    try {
        const token = req.header('Authorization').replace('Bearer ', '');
        if (!token) {
            return res.status(400).json({ message: "No token provided" });
        }
        const decoded = jwt.verify(token, process.env.JTWKey);
        const existingUser = await User.findById({ _id: decoded.id });
        if (!existingUser) {
            return res.status(404).json({ message: "User not found" });
        }
        if (existingUser.Refresh_token !== token) {
            return res.status(401).json({ message: "Token expired, please get new access token" });
        }
        const newAccessToken = jwt.sign({ id: existingUser._id, email: existingUser.email, name: existingUser.name }, process.env.JTWKey, { expiresIn: '1m' });
        existingUser.Access_token = token;
        await existingUser.save();
        return res.status(200).json({ message: "New access token generated", newAccessToken });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Server error" });
    }
}