//esme hum hum ek todo banayenge aur usse data base me save kar denge

//uske liye hame schema ke jarurat hai to inport karnge.
const todo = require('../model/todo');

//define rout handler

exports.createTodo = async(req,res)=>{
    try{
        //extract title and discription form request body
    const {title, description} = req.body;
        //create a new todo objet and insert into db
        const response = await todo.create({title,description});
        //send a json response with success flag
        res.status(200).json(
            {
                success:true,
                data:response,
                messate:"entry created successfully"
            }
        )
    }
    catch(error){
       console.error(error);
       console.log(error);
       res.statue(500).json(
        {
        success:false,
        data:"internal server error",
        message:error.message, 
       }
    )    
    }
}
