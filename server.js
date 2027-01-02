require("dotenv").config();
const express = require('express');
const path = require('path')
const app = express()
const mongoose = require('mongoose')
const profileSchema = require('./models/profiles')
const feedSchema = require('./models/feedback')

const PORT = process.env.PORT || 3500;

async function startServer() {
    try {
        await mongoose.connect(process.env.DATABASE_URI)
        console.log('connected to mongoDB')

    }
    catch (err) {
        console.error(err)
    }
}

startServer()

app.use(express.static(path.join(__dirname, "public")))
app.use(express.json())



app.get("/", (req,res) => {
    res.sendFile(path.join(__dirname, 'index.html'))

})

app.get('/home', (req,res) => {
    res.sendFile(path.join(__dirname, "home.html"))
})

app.get('/feedback', (req,res) => {
    res.sendFile(path.join(__dirname, 'feedback.html'))
})

app.get('/leaderboard', (req,res) => {
    res.sendFile(path.join(__dirname, 'leaderboard.html'))

})

app.get('/updates', (req,res) => {
    res.sendFile(path.join(__dirname, 'updates.html'))
})


app.get('/get/leaderboard', async (req,res) => {
    try{
        let ppl = await profileSchema.find()
        res.json(ppl)
    } 
    catch (err) {
        console.log(err)
    }
    
})

app.post('/post/feedback', async (req,res) => {
    try {
        const {name,complain,status} = await req.body;

        const send = await feedSchema.create({
            name: req.body.name,
            complain: req.body.complain,
            status: req.body.status,
        });
        res.status(201).json(send)
    }
    catch (err) {
        console.log(err)
    }
})

app.get('/get/feedback', async (req,res) => {
    try{
        let feedbacks = await feedSchema.find() 
        res.json(feedbacks)
    }
    catch (err) {
        console.log(err)
    }
})

app.post('/api/profile', async (req,res) => {
    try {

        const {name,pass} = await req.body;

        const exist = await profileSchema.findOne({name:name})

        if(exist) {
            return console.log('profile exists')
        }
        else{

        const saved = await profileSchema.create({
            name: req.body.name,
            password: req.body.password,
            coins: req.body.coins,
            ballColor: req.body.ballColor,
            highScore: req.body.highScore,
            autoUpgrade: req.body.autoUpgrade,
            manualUpgrade: req.body.manualUpgrade,
        });
        res.status(201).json(saved) }
    } catch (err) {
        res.status(400).json({error: err.message})
    }

})



app.get('/api/logIn', async (req,res) => {
    try {
        const accounts = await profileSchema.find()
        res.json(accounts)
    } 
    catch (err) {
        console.log(err)
    }
})

app.get('/api/data', async (req,res) => {
    try{    
        const nm = req.query.name
        const pp = await profileSchema.findOne({ name: nm });
        res.json(pp)
    }
    catch (err) {
        console.log(err)
    }
})


app.post('/post/upgrade', async (req,res) => {
    const {name,mode,level,coins} = await req.body
    try {
        const update = await profileSchema.findOneAndUpdate(
                {name:name},
                {$set: {
                    [`${mode}Upgrade.0.level${level}`] : true,
                     coins: Number(coins)
                }} )
    }
    catch (err) {
        console.log(err)
    }
})

app.post('/post/autoSave', async (req,res) => {
    const {name,coins,ballColor,highScore} = await req.body
    try {
        const save = await profileSchema.findOneAndUpdate(
            {name:name},
            {$set: {
                coins: coins,
                ballColor: ballColor,
                highScore: highScore,
            }}
        )
    }
    catch (err) {
        console.log(err)
    }
})



app.listen(PORT, () => {
    console.log('server running on port', PORT)
})