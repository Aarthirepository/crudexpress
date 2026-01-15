const express = require('express')


const routers = express.Router()

const courses = [
  { id: 1, name: "Frontend", description: "HTML, CSS, JS, React" },

  { id: 2, name: "Backend", description: "Node.js, Express, MongoDB" },
];



routers.get('/', (req,res)=>{
    const courseNames = courses.map(c=>c.name).join(", ")
    res.send(`courses:${courseNames} `);
})

routers.get('/:id', (req,res)=>{

    const id = parseInt(req.params.id)
    const course = courses.find(c=>c.id === id)

     if(course){
         res.send(`Course: ${course.name}, Description: ${course.description} `)
     }else{
        res.send(`Course not found`)
     }
})

module.exports = routers