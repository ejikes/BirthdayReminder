const cron = require('node-cron')
const nodemailer = require('nodemailer')
const User = require('../models/user')

const transport = nodemailer.createTransport({ // used to send out emails 
    service: 'gmail',
    auth: {
        user: process.env.EMAIL,
        pass: process.env.EMAIL_PASSWORD
    }
})

cron.schedule('0 7 * * *', async () => { // minute | hour | day of month | month | day of week
    const today = new Date()
    const currentMonth = today.getMonth() + 1 // to get the current month
    const currentDate = today.getDate() // to get the current day

    const users = await User.find() // find a users
    const birthdayUsers = users.filter(user => { // search for the users who's birth day fall on the current month and day
        return new Date(user.dob).getMonth() + 1 === currentMonth 
        && new Date(user.dob).getDate() === currentDate
    })

    for(const user of birthdayUsers) { // used to send out the emails to the users who's date has been found
        await transport.sendMail({
            from: process.env.EMAIL,
            to: user.email,
            subject: `It's your day ${user.username}`,
            html: `<h1>Happy Birthday ${user.username}!</h1> <p> Wishing you an amazing day!</p>`
        })
    }
})

