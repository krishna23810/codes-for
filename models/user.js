const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    email : {
        type: String,
        required: true,
        unique: true
    },
    paswword : {
        type: String,
        required: true
    },
    name : {
        type: String
    },
    Access_token : {
        type: String,
        created: Date.now(),
        expires: 1*60 // 1 minute
    },
    Refresh_token : {
        type: String,
        created: Date.now(),
        expires: 1*60*60*24*7 // 7 days
    }
});

module.exports = mongoose.model('User', userSchema);