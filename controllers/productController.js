const Product = require('../models/ProductSchema')


const createProduct = async(req,res) => {
    try {
        const { name ,  price} = req.body || {}

    if(!name || !price){
        return res.status(400).json("Name and price is required")
    }

    const newProduct = new Product({
        name,
        price,
        user: req.user.id
    })
    await newProduct.save()
    res.status(201)
        .json({
            message: "Product Created",
            newProduct
        })
    } catch (error) {
        res.status(500).json({message: 'Server Error', error: error.message})
    }
}

const getProduct = async(req,res) => {
        
        const findProduct = await Product.findById(req.params.id)
        
        if(!findProduct){
            return res
                .status(404)
                .json({
                    message: 'Product not found'
                })
        }

        res.status(200).json(findProduct)
    }

module.exports ={
    createProduct,
    getProduct
}