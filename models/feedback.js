const mongoose = require('mongoose')

const feedSchema = new mongoose.Schema(
    {
        name: {type:String, required: true},
        complain: {type:String, required: true},
        status: {type:String, required: true},
    }
)

module.exports = mongoose.model('feedback', feedSchema)