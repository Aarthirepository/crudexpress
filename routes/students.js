const express = require('express')

const routers = express.Router()

const students = [
{id:1, name:"Alice"},
{id:2,name:"Bob"},
{id:3, name:"Charlie"}
]

routers.get("/", (req,res)=>{
    const studentNames = students.map(s=>s.name).join(', ')
    res.send(`Students:${studentNames}`)
})


routers.get('/:id', (req,res)=>{
    const id = parseInt(req.params.id)
    const student = students.find(s=>s.id === id)

    if(student){
        res.send(`Student: ${student.name}`)
    }else{
        res.send(`Student not found`)
    }

})


module.exports = routers