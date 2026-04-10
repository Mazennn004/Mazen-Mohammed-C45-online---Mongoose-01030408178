import { User } from "../../DB/models/user.model.js"

export const checkUserExistsByEmail=async(req,res,next)=>{
 const {email}=req.body   
const user=await User.findOne({email})
if(user) throw new Error("User already exists",{cause:{status:409}})
next();

}