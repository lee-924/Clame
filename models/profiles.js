const mongoose = require('mongoose')

const profileSchema = new mongoose.Schema(
    {
        name: {type: String, required: true},
        password: {type:String, required: true},
        coins: {type:Number},
        ballColor: {type:String},
        autoUpgrade: [{
            levelOne: Boolean,
            levelTwo: Boolean,
            levelThree: Boolean,
        }],
        manualUpgrade: [{
            levelOne: Boolean,
            levelTwo: Boolean,
            levelThree: Boolean,
        }]
        
    }
)

module.exports = mongoose.model("profile", profileSchema)