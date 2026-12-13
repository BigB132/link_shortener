const mongoose = require('mongoose')

const schema = new mongoose.Schema({

    url: { 
        type: String,
        required: true,
    },
    
    shortened: {
        type: String,
        required: true,
    },

    password: {
        type: String
    },

    views: {
        type: Number,
        default: 0,
    },

    expireAfter: {
        type: Number,
        default: 0,
    }

})

const Entry = mongoose.model('Entry', schema);

module.exports = Entry;