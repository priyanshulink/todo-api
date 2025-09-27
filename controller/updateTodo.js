const todo = require("../model/todo");


//route handler

exports.updateTodo = async(req,res)=>{
    try{
        const id = req.params.id;
        const {title, description} = req.body;

        const todos = await todo.findByIdAndUpdate(
            {_id:id},
            {title,description, updatedAt:Date.now()},
        )
        res.status(200).json({
            success:true,
            data:todos,
            message:"updated successfully",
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