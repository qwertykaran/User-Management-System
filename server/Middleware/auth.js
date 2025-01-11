import User from "../Model/userModel.js"
import dotenv from "dotenv";
import jwt from "jsonwebtoken";

dotenv.config();

console.log(process.env.JWT_SECRET)
console.log(process.env.JWT_SECRET)

const auth = async(req,res,next)=>{
    try{
        const token = req.header("Authorization");
        if(!token){
            res.status(404).json({message:"no Token,authorization denied"});
        }
        const tokenPart = token.split(" ")[1];
        const verified = jwt.verify(tokenPart,process.env.JWT_SECRET);
        const user = await User.findById(verified.id);
        if(!user || user.token != tokenPart){
            return res.status(401).json({message:"Invalid or expired token"});
        }
        req.user=verified;
        next();
    }
    catch(error){
        return res.status(401).json({message:"Token is invalid or expired"});
    }
}

export default auth;