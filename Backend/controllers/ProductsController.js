const Product = require('../models/Products')
const cloudinary = require('../config/cloudinary')

exports.createProduct = async(req, res)=>{
    try {
        const {productTitle,productPrice,productBadge,productDescription}= req.body
        
        const result = await cloudinary.uploader.upload(req.file.path,{
            folder:"products"
        })
        
        const product = await Product.create({
            productTitle,
            productBadge,
            productPrice,
            productDescription,
            image:result.url,
            public_id:result.public_id            
        })
        res.json({success:true,message:"Product Added Successfully",product})

        
    } catch (error) {
        console.log(error);
        res.json({message:"Server Error",error})
        
    }
}


exports.getAllProducts = async(req,res)=>{
    try {
        const product = await Product.find()
        res.json({success:true,message:"Product Found",product})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Server error",error})
        
    }
}



exports.deleteProduct =async(req,res)=>{
    try {
        const product = await Product.findById(req.params.id)
        if(!product){
            return res.json({success:false,message:"Product Not Found"})
        }
        await cloudinary.uploader.destroy(product.public_id)
        await Product.findByIdAndDelete(req.params.id)
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Server error"})
        
    }
}


exports.updateProduct = async(req,res)=>{
    try {
        const {productBadge,productTitle,productDescription,productPrice} = req.body
        const product = await Product.findById(req.params.id)
        if(!product){
            return res.json({success:false,message:"Product not found"})
        }
        let image = product.image
        let public_id = product.public_id
        if(req.file){
            await cloudinary.uploader.destroy(product.public_id)

            const result = await cloudinary.uploader.upload(req.file.path,{
                folder:"products"
            })
            image = result.url,
            public_id=result.public_id
        }
        await Product.findByIdAndUpdate(req.params.id,{
            productTitle,
            productBadge,
            productDescription,
            productPrice,
            image,
            public_id
        })

        res.json({success:true,message:"Updated"})

    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Server error ",error})
        
    }
}