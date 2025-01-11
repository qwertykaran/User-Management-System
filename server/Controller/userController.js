import User from "../Model/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config()

export const createUser = async (req,res)=>{
    try{
        const userData =  new User(req.body);
        if(!userData){
            res.status(404).json({msg:"User not found"});
        }
        await userData.save();
        res.status(200).json({msg:"User got created successfully"});
    }
    catch(error){
        res.status(500).json({err:error})
    }
}

export const getAll = async (req,res)=>{
    try{
        const userData = await User.find();
        if(!userData){
            res.status(404).json({msg:"User not found"});
        }
        res.status(200).json(userData);
    }
    catch(error){
        res.status(500).json({err:error})
    }
}

export const getOne = async (req,res)=>{
    try{
        const id = req.params.id;
        const userData = await User.findById(id);
        if(!userData){
            res.status(404).json({msg:"User not found"});
        }
        res.status(200).json(userData);
    }
    catch(error){
        res.status(500).json({err:error})
    }
}

export const updateUser = async (req,res)=>{
    try{
        const id = req.params.id;
        const userExist = await User.findById(id);
        if(!userExist){
            res.status(404).json({msg:"User not found"});
        }
        const updatedUser = await User.findByIdAndUpdate(id,req.body,{new:true});
        res.status(200).json(updatedUser)
    }
    catch(error){
        res.status(500).json({err:error})
    }
}

export const deleteUser = async (req,res)=>{
    try{
        const id = req.params.id;
        const userExist = await User.findById(id);
        if(!userExist){
            res.status(404).json({msg:"User not found"});
        }
        const deletedUser = await User.findByIdAndDelete(id,req.body,{new:true});
        res.status(200).json(deletedUser)
    }
    catch(error){
        res.status(500).json({err:error})
    }
}

export const register = async(req,res)=>{
    try{
        const {name,email,password,age} = req.body;
        if(!name || !email || !password || !age){
            res.status(404).json({message:"All fields are required"});
        }
        const salt = await bcrypt.genSalt();
        const hashedpassword = await bcrypt.hash(password,salt);
        const newUser = new User({name,email,password:hashedpassword,age});
        await newUser.save();
        res.status(200).json({message:"User registered"}); 
    }
    catch(error){
        res.status(500).json({message:"Internal server error"});
    }
}

export const login = async(req,res)=>{
    try{
        const {email,password} = req.body;
        if(!email || !password){
            res.status(404).json({message:"All fields are required"});
        }
        const user = await User.findOne({email});
        if(!user){
            res.status(404).json({message:"User not found"});
        }

        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            res.status(401).json({message:"Invalid credentials"});
        }
        const token = jwt.sign({id:user.id},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN || "1h"})
        user.token = token;
        await user.save();
        res.status(200).json({
            token,user:{
                id:user.id,
                name:user.name,
                email:user.email,
                age:user.age
            }
        })
    }
    catch(error){
        res.status(401).json({message:error.message})
    }
}

export const logout = async(req,res)=>{
    try{
        const user = await User.findById(req.user.id);
        if(!user){
            return res.status(404).json({msg:"User not found"});
        }
        user.token="";
        await user.save();
        res.status(200).json({msg:"Logged out successfully!"});
    }
    catch(error){
        res.status(500).json({error:error.message});
    }
}