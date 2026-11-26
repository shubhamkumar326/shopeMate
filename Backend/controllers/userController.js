const User = require('../models/user')
const transporter = require('./emailController')

const jwt = require('jsonwebtoken')

exports.createUser =async(req,res)=>{
    try {
        const {email} = req.body
        const user = await User.create(req.body)
        await transporter.sendMail({
            from:process.env.Email,
            to:email,
            subject:'Test Email',
            html:`<h1>Test email body</h1>`
        })
        res.json({success:true,message:"User created Successfully",user})
    } catch (error) {
        res.json({success:false,message:error})
    }
}


exports.loginUser = async(req,res)=>{
    try {
        const {email,password} = req.body 
        const user = await User.findOne({email})
        if(!user){
            return res.json({success:false,message:"User not found"})
        }
        if(user.password!==password){
            return res.json({success:false,message:"Invalid Password"})
        }
        const token = jwt.sign(
            {id:user._id,role:user.userType},
            process.env.SECREAT_KEY,
            {expiresIn:'1d'}
        )
        const role = user.userType
        return res.json({success:true,message:"User login Successfully",token,role})
    } catch (error) {
        return res.json({success:false,message:"Server error",error})
        console.log(error);
        
    }
}


