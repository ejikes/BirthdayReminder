require('dotenv').config();
const path = require('path')
const morgan = require('morgan')
const express = require('express');
const connectDB = require('./src/config/db')
const userRoute = require('./src/routes/userRoute')
require('./src/services/birthdayService') // requires the cronJob file and starts it's job 

const port = process.env.PORT
const app = express();

connectDB() // to launch the database

app.use(morgan('dev')) // Used for logging
app.use(express.json()) // used to get and read the data from the body as JSON
app.use(express.urlencoded({ extended: true })) // used to get or read complex data from the body 
app.use(express.static('public'))
app.use('/api/users', userRoute)

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

app.listen(port, () => {
    console.log(`Server started at ${port}`)
})
