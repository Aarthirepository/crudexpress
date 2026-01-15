const express = require('express')

const router = express.Router()

router.get('/', (req,res)=>{
    res.send("Welcome Students")
})

module.exports = router