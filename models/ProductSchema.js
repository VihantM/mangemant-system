const { Timestamp } = require('mongodb')
const mongoose = require('mongoose')


const ProductSchema = mongoose.Schema({
    'name':{
        type: String,
        required: true
    },
    'price':{
        type: Number,
        required: true
    },
    'user': {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
},
{timestamps:true})


module.exports = mongoose.model('Product',ProductSchema)

