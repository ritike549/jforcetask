import jwt from "jsonwebtoken"
export const authenticate=async (req,res,next)=>{
    try{
        const token=req.headers.authorization?.split(" ")[1]
        console.log(token)
        if(!token){
            return res.status(401).json({
                message:"token not found",
                success:false
            })
        }
        const decoded=jwt.verify(token,"yashveer")
        req.user=decoded
        next()
    }catch(err){
        console.log(err)
        return res.status(401).json({
            message:"invalid token",
            success:false
        })
    }
}
export const authorization = (roles) => {
  return (req, res, next) => {
    try {
      if (!roles.includes(req.user.role)) {
        return res.status(403).json({
          message: "You are not authorized",
          success: false
        });
      }

      next();

    } catch (err) {
      return res.status(500).json({
        message: "Something went wrong",
        success: false
      });
    }
  };
};
