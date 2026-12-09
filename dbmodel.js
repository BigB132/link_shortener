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
    }

})

const Entry = mongoose.model('Entry', schema);

module.exports = Entry;