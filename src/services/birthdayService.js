require('dotenv').config()
const cron = require('node-cron')
const nodemailer = require('nodemailer')
const User = require('../models/user')
const logger = require('../config/logger')

const transport = nodemailer.createTransport({ // used to send out emails 
    service: 'gmail',
    auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASSWORD
    }
})

cron.schedule('* * * * *', async () => { // minute | hour | day of month | month | day of week
    try {
        logger.info('Cron job has started')
    const today = new Date()
    const currentMonth = today.getMonth() + 1 // to get the current month
    const currentDate = today.getDate() // to get the current day

    const users = await User.find() // find a users
    const birthdayUsers = users.filter(user => { // search for the users who's birth day fall on the current month and day
        return new Date(user.dob).getMonth() + 1 === currentMonth 
        && new Date(user.dob).getDate() === currentDate
    })
    logger.info(`Found ${birthdayUsers.length} birthday users today`)

    for(const user of birthdayUsers) { // used to send out the emails to the users who's date has been found
        await transport.sendMail({
            from: process.env.EMAIL,
            to: user.email,
            subject: `It's your day ${user.username}`,
            html: `<h1>Happy Birthday ${user.username}!</h1> <p> Wishing you an amazing day!</p>`
        })
        logger.info(`Email was sent successfully to ${user.email}`)
    }
    } catch (error) {
        logger.error(error.message)
    }
})

