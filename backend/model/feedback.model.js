import mongoose from "mongoose"
const Schema=mongoose.Schema
const feedbackSchema=new Schema({
    feedback:{
        type:String,
        required:true
    },
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User"
    }
})
const Feedback=mongoose.model("Feedback",feedbackSchema)
export default Feedback;