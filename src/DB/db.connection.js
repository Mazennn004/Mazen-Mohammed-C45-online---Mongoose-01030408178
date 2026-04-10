import mongoose from "mongoose"

const DB_URL=`mongodb://localhost:27017/stickyNotesDb`


export const checkDBConnetion=async ()=>{
    try{
        await mongoose.connect(DB_URL);
        console.log("database connection established successfully");
        
    }
    catch{
        console.log("could not establish a connection with mongo db");
        
    }
}