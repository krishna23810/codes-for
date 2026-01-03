// const { config } = require('dotenv');
const mongoose = require('mongoose');
require('dotenv').config();

const URL = process.env.DBURL ;
const connectDB = async () => {
    try {
        await mongoose.connect(URL, {
            // useNewUrlParser: true,
            // useUnifiedTopology: true,
        });
        console.log('MongoDB connected successfully');
    } catch (err){
        console.error('MongoDB connection failed:', err.message);
    }
};

module.exports = connectDB;