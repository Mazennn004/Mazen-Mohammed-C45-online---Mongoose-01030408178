import { Router } from "express";
import * as US from "./user.service.js";
import { checkUserExistsByEmail } from "../../middlewares/users/checkUserExistenceByEmail.middleware.js";
import { checkReqBodyExists } from "../../middlewares/checkReqBodyExists.middleware.js";

export const userRouter = Router();

userRouter.post(
  "/signup",
  checkReqBodyExists,
  checkUserExistsByEmail,
  async (req, res, next) => {
    const data = await US.signUpService(req.body);
    res.status(201).json({ message: "success", data });
  },
);
userRouter.post("/login",checkReqBodyExists,async(req,res)=>{
    const data=await US.logInService(req.body);
    res.status(200).json({message:"success",data})
})

userRouter.patch("/:_id",checkReqBodyExists,async(req,res)=>{
    const data=await US.updateLoggedUserDataService(req.params,req.body);
     res.status(200).json({message:"success",data})
})
userRouter.delete("/:_id",async(req,res)=>{
    const data=await US.deleteLoggedInUserService(req.params);
    res.status(200).json({message:"success",data});
})
userRouter.get("/",async(req,res)=>{
const data=await US.getLoggedinUserData(req.params);
res.status(200).json({message:"success",data});
})