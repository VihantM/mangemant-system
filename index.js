require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const PORT = process.env.PORT || 3000

const MONGO_URI = process.env.MONGO_URI
mongoose.connect(MONGO_URI)
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.error('Could not connect to MongoDB', err))

const auth = require('./middleware/auth')


const userController = require('./controllers/userController')
app.post('/users/register', userController.register);
app.post('/users/login', userController.login);
app.get('/users/profile', auth, userController.profile);

const orderController = require('./controllers/orderController')
app.post('/orders', auth, orderController.createOrder);
app.get('/orders/:id', orderController.getOrders);

const productController = require('./controllers/productController')
app.post('/product', auth, productController.createProduct)
app.get('/product/:id', productController.getProduct)
app.listen(PORT, () => {
    console.log(`Listening on the port ${PORT}`)
})
