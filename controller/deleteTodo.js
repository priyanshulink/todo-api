const todo = require("../model/todo");


//route handler

exports.deleteTodo = async(req,res)=>{
    try{
       const id = req.params.id;
       
       const todos = await todo.findByIdAndDelete({_id:id});
       res.json({
        success:true,
        message:"Todo deleted",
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