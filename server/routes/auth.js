import express from 'express';
import User from '../models/User.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken'
import middleware from '../middleware/middleware.js';

const router = express.Router()

router.post('/register',async (req,res)=>{
    try{
        console.log("hi",req.body)
        const {name,email,password}=req.body
        console.log("hi2",name)
        const user = await User.findOne({email})
        console.log("hi3",user)
        if(user){
            return res.status(401).json({success:false,messeage: 'User is already exist'});
        }
        const hashPassword =await bcrypt.hash(password,10)

        const newUser = new User({
            name,email,password:hashPassword
        })
        console.log("hi3",newUser)
        await newUser.save()
        return res.status(201).json({success:true,messeage: 'Account Created'});
    }catch(err){
        console.log(err)
        return res.status(500).json({success:false,messeage: 'Adding User Error'});
    }
})

router.post('/login',async (req,res)=>{
    try{
        console.log("hi",req.body)
        const {email,password}=req.body
        const user = await User.findOne({email})
        console.log("hi",user)
        if(!user){
            return res.status(400).json({success:false,messeage: 'User is not exist'});
        }
        const checkedPassword =await bcrypt.compare(password,user.password)

        if(!checkedPassword){
            return res.status(400).json({success:false,messeage: 'Wrong Credentails'});
        }

        const token =jwt.sign({id:user._id},"secrtetcodeidnoteapp",{expiresIn:'5h'});
        console.log("token",token)
        return res.status(200).json({success:true,token,user:{name:user.name},messeage: 'User login successfully!'});
    }catch(err){
        return res.status(500).json({success:false,messeage: 'Error in login'});
    }
})

router.get('/verify',middleware,async (req,res)=>{
    return res.status(200).json({success:true,user:req.user})
})

export default router;