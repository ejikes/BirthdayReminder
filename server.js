require('dotenv').config();
require('./src/services/birthdayService') // requires the cronJob file and starts it's job 
const path = require('path')
const morgan = require('morgan')
const express = require('express');
const connectDB = require('./src/config/db')
const userRoute = require('./src/routes/userRoute')
const resendRoute = require('./src/routes/resendRoute')

const port = process.env.PORT
const app = express();

app.use(morgan('dev')) // Used for logging
app.use(express.json()) // used to get and read the data from the body as JSON
app.use(express.urlencoded({ extended: true })) // used to get or read complex data from the body 
app.use(express.static('public'))
app.use('/api/users', userRoute)
app.use('/api/resend', resendRoute) // used for webhook 

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

const startServer = async () => {
    try {
        await connectDB() // connect to database before serving requests
        app.listen(port, () => {
            console.log(`Server started at ${port}`)
        })
    } catch (error) {
        console.error('Server startup failed:', error.message)
        process.exit(1)
    }
}

startServer()
