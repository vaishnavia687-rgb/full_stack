const mongoose=require("mongoose");
const TaskSchema=mongoose.Schema({
    title:{
        type:String,
        required:true
        
    },
    description:{
        type:String,
        default:""
    },
    status:{
        type:String,
        enum:["pending","in-progress","completed"],
        default:"pending"
    },
    priority:{
        type:String,
        enum:["low","medium","high"],
        default:"medium"
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        reqired:true
    }
},
{

    timestamps:true
}
)

module.exports=mongoose.model("Task",TaskSchema)