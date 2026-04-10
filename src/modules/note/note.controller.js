import { Router } from "express";
import * as NS from "./note.service.js";
import { checkReqBodyExists } from "../../middlewares/checkReqBodyExists.middleware.js";

export const notesRouter=Router();
notesRouter.post("/:_id",checkReqBodyExists,async (req,res)=>{
    const data=await NS.createNote(req.body,req.params);
    return res.status(201).json({status:"success",data})
})
notesRouter.patch("/:_id",checkReqBodyExists,async(req,res)=>{
    const data=await NS.updateNote(req.body,req.params);
     return res.status(200).json({status:"success",data})
})
notesRouter.put("/:_id",checkReqBodyExists,async(req,res)=>{
    const data=await NS.replaceNote(req.body,req.params);
     return res.status(200).json({status:"success",data})
})
notesRouter.put("/all/:_id",checkReqBodyExists,async(req,res)=>{
    const data=await NS.updateTitleAllNotes(req.body,req.params);
     return res.status(200).json({status:"success",data})
})
notesRouter.delete("/:_id",checkReqBodyExists,async(req,res)=>{
    const data=await NS.deleteNoteById(req.body,req.params);
     return res.status(200).json({status:"success",data})
})
notesRouter.get("/:_id",async(req,res)=>{
    const data=await NS.getSortedpaginatedNotes(req.params,req.query);
     return res.status(200).json({status:"success",data})
})
notesRouter.post("/getNoteById/:_id",async(req,res)=>{
    const data=await NS.getNoteById(req.body,req.params);
     return res.status(200).json({status:"success",data})
})
notesRouter.get("/getByContent/:_id",async(req,res)=>{
    const data=await NS.getNoteByContent(req.params,req.query);
     return res.status(200).json({status:"success",data})
})
notesRouter.get("/getNotesWithUserData/:_id",async(req,res)=>{
    const data=await NS.getNotesWithUserData(req.params);
     return res.status(200).json({status:"success",data})
})
notesRouter.delete("/deleteAllNotes/:_id",async(req,res)=>{
    const data=await NS.deleteAllUserNotes(req.params);
     return res.status(200).json({status:"success",data})
})

