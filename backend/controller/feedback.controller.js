import Feedback from "../model/feedback.model.js"

export const feedback=async(req,res)=>{
    try{
        const {feedback,userId}=req.body
        const data=await Feedback.create({feedback,userId})
        return res.status(200).json({
            data,
            message:"feedback is submitted successfully",
            success:true
        })
    }catch(err){
        console.log(err)
        return res.status(500).json({
            message:"something went wrong",
            success:false
        })
    }
}
export const getfeedback=async(req,res)=>{
    try{
         const data=await Feedback.find()
         return res.status(200).json({
            data,
            message:"feedback is fetched successfully",
            success:true
         })
    }catch(err){
        return res.status(500).json({
            message:"something went wrong",
            success:false
        })
    }

}
export const deletefeedback=async(req,res)=>{
    try{
         const {id}=req.params
         await Feedback.findByIdAndDelete(id)
         return res.status(200).json({
            message:"feedback is deleted successfully",
            success:true
         })
    }catch(err){
        return res.status(500).json({
            message:"something went wrong",
            success:false
        })
    }
}
export const updatefeedback=async(req,res)=>{
    try{
       const {id}=req.params
       const {feedback}=req.body
       const data=await Feedback.findByIdAndUpdate(id,{feedback})
       return res.status(200).json({
        data,
        message:"feedback is updated successfuly",
        success:true
       })
    }catch(err){
         return res.status(500).json({
            message:"something went wrong",
            success:false
        })
    }
    
}
export const getFeedbackById=async(req,res)=>{
     try{
              const {id}=req.params
              const data=await Feedback.findById(id)
              return res.status(200).json({
                data,
                message:"feedback is fetched succefully",
                success:true
              })
     }catch(err){
        return res.status(500).json({
            message:"something went wrong",
            success:false
        })
     }
}