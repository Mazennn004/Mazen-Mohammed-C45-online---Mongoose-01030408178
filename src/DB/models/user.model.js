import mongoose, {Schema} from "mongoose"
/*
• name (String, required)
• email(String, Unique, required)
• Password (String, required)
• Phone (String, required)
• age (Number)
**/ 
const userSchema=new Schema({
name:{
    type:String,
    required:[true,"DbValidationLayer:name is required"]
},
email:{
type:String,
unique:true,
required:[true,"DbValidationLayer:email is required"]
},
password:{
    type:String,
    required:[true,"DbValidationLayer:password is required"]
},
phone:{
    type:String,
    required:[true,"DbValidationLayer:phone is required"]
},
age:{
    type:Number,
    min:18,
    max:60
}
})

export const User=mongoose.model("user",userSchema)