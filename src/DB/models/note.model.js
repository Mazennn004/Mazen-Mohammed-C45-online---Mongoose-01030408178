import mongoose, { Schema } from "mongoose";

const noteSchema = new Schema({
  title: {
    type: String,
    required: [true, "DBValidtionLaye:title is required"],
    validate: {
      validator:(v)=>{
 return /[a-z]/.test(v);
      }
    },
  },
  content:{type:String,required:[true]},
  userId:{type:Schema.Types.ObjectId,
    ref:"user",
    required:true,
  }
},{
    timestamps:true,
    
});

export const Note=mongoose.model("note",noteSchema)