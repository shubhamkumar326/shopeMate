const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
    productTitle:String,
    productPrice:String,
    productBadge:String,
    productDescription:String,
    image:String,
    public_id:String,
})


module.exports = mongoose.model('products',productSchema)