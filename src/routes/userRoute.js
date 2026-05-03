const express = require('express')
const mongoose = require('mongoose')
const User = require('../models/user')
const router = express.Router()
const logger = require('../config/logger')
const limiter = require('../config/rateLimit')
const myCache = require('../config/cache')

router.post('/register', limiter, async (req, res) => {
    try {
        if (mongoose.connection.readyState !== 1) {
            return res.status(503).send('Database unavailable. Please try again later.')
        }

        const { username, email, dob } = req.body
        await User.create({ username, email, dob })
        logger.info('Birthday created')
        myCache.del('users') // clear cache to update the users
        res.status(201).send('Created Successfully')
    } catch (error) {
        logger.error('Failed to create birthday' + error.message)
        res.status(500).send('Failed to create: ' + error.message)
    }
})


module.exports = router