const express = require('express')
const User = require('../models/user')
const router = express.Router()

router.post('/register', async (req, res) => {
    try {
        const { username, email, dob } = req.body
        await User.create({ username, email, dob })
        res.status(201).send('Created Successfully')
    } catch (error) {
        res.status(500).send('Failed to create: ' + error.message)
        console.log(error)
    }
})


module.exports = router