//esme hum hum ek todo banayenge aur usse data base me save kar denge

//uske liye hame schema ke jarurat hai to inport karnge.
const todo = require('../model/todo');

//define rout handler

exports.getTodo = async(req,res)=>{
    try{
        //fetch all todo item form database;
         const todos = await todo.find({});

         //response update
         res.status(200)
         .json({
            success:true,
            data:todos,
            message:"entire todo data fetched",
         })
    }
    catch(error){
         console.error(error);
         res.status(500).json({
            success:false,
            error:error.message,
            message:"server error",
         })
    }
}


exports.getTodoById = async(req,res)=>{
     try{
        //find todo item based on id.
        const id = req.params.id;
        const todos = await todo.findById({_id:id});
        
        //data for given id not found
        if(!todos){
            return res.status(404).json({
                success:false,
                message:"no data found with given id",
            })
        }
        //data for given id found
        res.status(200).json({
            status:true,
            data:todos,
            message:`todo ${id} data successfully fethched`,
        })
         
    }
    catch(error){
           console.error(error);
            res.status(500).json({
            success:false,
            error:error.message,
            message:"server error",
         })  
    }
}