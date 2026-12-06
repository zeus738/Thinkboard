import mongoose from "mongoose";

//1- create a schema
//2 - model based off of the schema

const noteSchema = new mongoose.Schema({
    title:{
        type : String,
        required : true
    },
    content: {
        type : String,
        required : true
    }
},
{timestamps : true}//created at and updated at
)

const Note = mongoose.model("Note" , noteSchema)
//every note model will have a title, content , timestamp

export default Note