const mongoose = require('mongoose');

require('dotenv').config();//by this line every thing that you defint in .env will load on process object.
const dbconnect = ()=>{
    mongoose.connect(process.env.DATABASE_URL,{
        useNewUrlParser:true,
        useUnifiedTopology:true
    })
    .then(()=>{console.log("connected")})
    .catch((error)=>{
        console.log("error");
        console.error(error.message);
        
        process.exit(1);
    });
    
}
module.exports = dbconnect;