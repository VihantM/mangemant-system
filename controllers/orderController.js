const Order = require('../models/OrderSchema')

const createOrder = async (req, res) => {
    try {
        const { name, amount } = req.body || {}

        if (!name || !amount) {
            return res.status(400).json({ message: 'Name and amount are required' })
        }

        const newOrder = new Order({
            name,
            amount,
            user: req.user.id
        })

        await newOrder.save()
        res.status(201).json(newOrder)
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

const getOrders = async (req, res) => {
    try {
        const orders = await Order.findById(req.params.id)
        res.status(200).json(orders)
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message })
    }
}

module.exports = {
    createOrder,
    getOrders
}
