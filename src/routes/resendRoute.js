const express = require('express')
const logger = require('../config/logger')

const router = express.Router()

router.post('/webhook', (req,res) => {
    if(req.body.type === 'email.delivered'){
        logger.info('Email was sucessful')
    }else if(req.body.type === 'email.bounced'){
        logger.error('Email failed')
    }
    res.status(200).send('Webhook received')
})

module.exports = router