const express = require('express')
const { createProduct, getAllProducts, deleteProduct, updateProduct } = require('../controllers/ProductsController')
const upload = require('../middleware/upload')

const router = express.Router()


router.post('/add-product',upload.single('image'),createProduct)
router.get('/get-product',getAllProducts)
router.delete('/delete-product/:id',deleteProduct)
router.put('/update-product/:id',upload.single('image'),updateProduct)


module.exports = router