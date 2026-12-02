const jwt=require('jsonwebtoken')
const protect=async(req,res,next)=>{
    try{
        const token=req.cookies.token;
        if(!token){
            return res.status(400).json({msg:"please login"})
        }
const decoded=jwt.verify(token,process.env.JWT_SECRET)
req.user=decoded
next()
    }catch(error){
        res.status(401).json({msg:"invalid token"})
    }
}
module.exports={protect}