const express = require('express');
const app = express();

//LOAD CONFIG FORM ENV FILE
require("dotenv").config();
const PORT = process.env.PORT||4000;

app.use(express.json());
const todoRoutes = require("../lacture-tow/routes/todo");
app.use('/api/v2', todoRoutes);
app.listen(PORT,()=>{
    console.log(`app is runnig succesfully at ${PORT}`);
}) 

//db connect
const dbconnect = require('../lacture-tow/config/database');
dbconnect();

//default rout
app.get('/',(req, res)=>{
    res.send("<h1>this is my home page</h1>" );
})