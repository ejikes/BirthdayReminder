const express = require('express')
const User = require('../models/user')
const router = express.Router()
const logger = require('../config/logger')

router.post('/register', async (req, res) => {
    try {
        const { username, email, dob } = req.body
        await User.create({ username, email, dob })
        logger.info('Birthday created')
        res.status(201).send('Created Successfully')
    } catch (error) {
        logger.error('Failed to create birthday' + error.message)
        res.status(500).send('Failed to create: ' + error.message)
    }
})


module.exports = router