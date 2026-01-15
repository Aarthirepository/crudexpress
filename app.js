const express = require('express')

const app= express()


const homeRouter = require('./routes/home')
const studentRouter = require('./routes/students')
const courseRouter = require('./routes/courses')
const unknownRouter= require('./routes/unknown')


app.use('/home',homeRouter)
app.use('/students', studentRouter)
app.use('/courses', courseRouter)
app.all('/unknown', unknownRouter)


app.listen(3000, ()=>{
     console.log("Server is running")
})