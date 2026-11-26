const Contacts = require('../models/contact')

exports.createContact = async(req,res)=>{
    try {
        const {name,email,phone,message} = req.body
        const contact = await Contacts.create({
            name,
            email,
            phone,
            message
        })
        res.json({success:true,message:"Contact Saved",contact})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Server error",error})
    }
}




exports.getContact = async(req,res)=>{
    try {
        const contact = Contacts.find()
        res.json({success:true,message:"Contact Found",contact})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Server error",error})
    }
}

