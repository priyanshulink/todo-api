const mongoose =  require('mongoose');// mongoose is also use for defining schema

const todoSchema = new mongoose.Schema(
    {
        title:{
            type: String,//this tell use the type of titel
            required : true,// this says that it is required
            maxLength:50,// this says that it is required.
        },
        description:{
            type: String,
            required : true,
            maxLength:50,
        },
        createdAt:{
            type: Date,
            required : true,
            default: Date.now(),
        },
        updatedAt:{
            type: Date,
            required : true,
            default: Date.now(),
        }
    },
);

module.exports = mongoose.model("Todo", todoSchema);
//this is the way of exporting schema. with the name of "Todo".  