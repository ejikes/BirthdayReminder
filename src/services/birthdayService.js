require('dotenv').config()
const cron = require('node-cron')
const { Resend } = require('resend')
const User = require('../models/user')
const logger = require('../config/logger')
const myCache = require('../config/cache')

const resend = new Resend(process.env.RESEND_API_KEY) 

cron.schedule('* * * * *', async () => { // minute | hour | day of month | month | day of week
    try {
        logger.info('Cron job has started')
    const today = new Date()
    const currentMonth = today.getMonth() + 1 // to get the current month
    const currentDate = today.getDate() // to get the current day

    let users = myCache.get('users')  
        if(users == undefined) {
        users = await User.find() // find a users
        myCache.set('users', users) // saves the data to the cache
    }
    const birthdayUsers = users.filter(user => { // search for the users who's birth day fall on the current month and day
        return new Date(user.dob).getMonth() + 1 === currentMonth 
        && new Date(user.dob).getDate() === currentDate
    })
    logger.info(`Found ${birthdayUsers.length} birthday users today`)

    for(const user of birthdayUsers) { // used to send out the emails to the users who's date has been found
        await resend.emails.send({
            from: 'onboarding@resend.dev',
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

