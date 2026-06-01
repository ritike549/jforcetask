import express from "express";
import mongoose from "mongoose";
import userRouter from "./router/user.router.js"
import cors from "cors"
import feedbackRouter from "./router/feedback.router.js"


const port =8000
const app=express();
app.use(express.json())
app.use(cors());


app.get("/",(req,res)=>{
    return res.send("jforce")
})
mongoose.connect("mongodb://localhost:27017/library").then(()=>{console.log("connected to database")}).catch((err)=>{console.log(err)})
app.use("/api/user",userRouter)
app.use("/api/feedback",feedbackRouter)

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      message: "Invalid JSON payload",
      error: err.message,
      success: false,
    })
  }

  next(err)
})

app.listen(port,()=>{console.log(`server is running on port ${port}`)})