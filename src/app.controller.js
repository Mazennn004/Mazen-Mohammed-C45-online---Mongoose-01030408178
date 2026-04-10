import express from "express";
import globalErrorHandler from "./middlewares/global-error-handler.middleware.js";
import { checkDBConnetion } from "./DB/db.connection.js";
import { User } from "./DB/models/user.model.js";
import { userRouter } from "./modules/user/user.controller.js";
import { notesRouter } from "./modules/note/note.controller.js";
import { Note } from "./DB/models/note.model.js";


const PORT = 3000;
const app = express();
export const bootstrap = () => {
    //databse connection
    checkDBConnetion();
    //App init
  app.get("/", (req, res) => {
    return res.status(200).json({ message: "Welcome To sticky notes server" });
  });
//JSON Parser
  app.use(express.json());
  //Routes
  app.use("/users",userRouter)
  app.use("/notes",notesRouter)


  //invalid routes
  app.use("{/*demo}", (req, res) => {
    return res.status(404).json({ status: "fail", message: "invalid url" });
  });
  //global error handler middleware
  app.use(globalErrorHandler);
  app.listen(PORT, (err) => {
    if (err) {
      console.log(`error running server on ${PORT}`, err);
      return;
    }
    console.log(`server is running on ${PORT}`);
  });
};
