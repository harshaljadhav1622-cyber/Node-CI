const express = require('express')

const app = express()

app.get("/",(req,res)=>{
    res.send("Home API")
})
app.get("/home",(req,res)=>{
    res.send("Pipeline is Working Euuuu")
})
app.get("/pipeline",(req,res)=>{
    res.send("Pipeline is Working Properly...")
})

app.listen(3000,"0.0.0.0",()=>{
    console.log("Server Started")
})