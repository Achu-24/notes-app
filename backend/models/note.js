import mongoose from "mongoose";

const noteSchema=new mongoose.Schema({
    title:{type:String,required:true},
    content:{type:String,required:true},
    tags:[{type:String}],
    userID:{type:mongoose.Schema.Types.ObjectID,ref:"user"}
},{timestamps:true}
);

export default mongoose.model("note",noteSchema);