import User from "../model/user.model.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
export const registerUser=async(req,res)=>{
    try{
           const {username,email,password,confirmPassword}=req.body
           if(password!==confirmPassword){
            return res.status(400).json({
                message:"password and confirm password do not match",
                success:false
            })
           }
           const encryptedPassword=await bcrypt.hash(password,10)
           const data =await User.create({username,email,password:encryptedPassword})
           return res.status(201).json({
            data,
            message:"user is created successfully",
            success:true
           })
    }catch(err){
        return res.status(500).json({
            message:"something went wrong",
            success:false
        }) 
    }
}
export const login=async(req,res)=>{
    try{
        const {username,password}=req.body
        const user=await User.findOne({username})
        if(!user){
            return res.status(404).json({
                message:"user not found",
                success:false
            })
        }
        const match=await bcrypt.compare(password,user.password)
        if(!match){
            return res.status(400).json({
                message:"invalid password",
                success:false
            })
        }
        const token=await jwt.sign({id:user._id,role:user.role},"yashveer")
        return res.status(200).json({
            token,
            userId:user._id,
            message:"login successfully",
            success:true
        }) 
    }catch(err){
        return res.status(500).json({
            message:"something went wrong",
            success:false
        })
    }
}