import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import razorpay from "razorpay"
import Stripe from "stripe"

const currency = 'inr';
const deliveryCharge = 10;

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)

const razorpayInstance = new razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET
})

//placing order using the cod method
const placeOrder = async (req, res) => {

    try {

        const { userId, items, amount, address } = req.body;

        const orderData = {
            userId,
            items,
            address,
            amount,
            paymentMethod: "COD",
            payment: false,
            date: Date.now()
        }

        const newOrder = new orderModel(orderData)
        await newOrder.save()

        await userModel.findByIdAndUpdate(userId, { cartData: {} })

        res.json({ success: true, message: "Order placed by Cash on Delivery" })

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }

}


//placing order using the rezorpay method
const placeOrderRazorpay = async (req, res) => {
    try {
        const { userId, items, amount, address } = req.body;

        const orderData = {
            userId,
            items,
            amount,
            address,
            paymentMethod: "Razorpay",
            payment: false,
            data: Date.now()
        }

        const newOrder = new orderModel(orderData);
        await newOrder.save();

        const options = {
            amount: amount * 100,
            currency: currency.toUpperCase(),
            receipt: newOrder._id.toString()
        }

        // await razorpayInstance.orders.create(options, (error, order) => {
        //     if (error) {
        //         console.log(error);
        //         return res.json({ success: false, message: error });
        //     }
        //     res.json({ success: true, order });
        // })

        const order = await razorpayInstance.orders.create(options);
        res.json({success: true, order});

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

const verifyRazorpay = async (req, res) => {
    try {
        const { userId, razorpay_order_id } = req.body;
        
        const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id)
        
        if(orderInfo.status === 'paid'){
            await orderModel.findByIdAndUpdate(orderInfo.receipt,{payment: true})
            await userModel.findByIdAndUpdate(userId, {cartData: {}})

            res.json({success: true, message: "Payment Successful"})
        }else{
            res.json({success: false, message: "Payment Failed"});
        }

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

//All order for the admin panel
const allOrders = async (req, res) => {
    try {
        const orders = await orderModel.find({})
        res.json({ success: true, orders })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

//user order data for frontend
const userOrders = async (req, res) => {

    try {
        const { userId } = req.body;

        const orders = await orderModel.find({ userId });

        res.json({ success: true, orders });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }

}

//update order status from admin panel
const updateStatus = async (req, res) => {

    try {
        const { orderId, status } = req.body;

        await orderModel.findByIdAndUpdate(orderId, { status })

        res.json({ success: true, message: "Status Updated" })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message })
    }

}

//placing order using stripe method
const placeOrderStripe = async (req, res) => {
    try {
        const { userId, items, amount, address } = req.body;
        const { origin } = req.headers;

        const orderData = {
            userId,
            items,
            amount,
            address,
            paymentMethod: "Stripe",
            payment: false,
            date: Date.now()
        }

        const newOrder = new orderModel(orderData);
        await newOrder.save();

        const line_items = items.map((item) => ({
            price_data: {
                currency: currency,
                product_data: {
                    name: item.name
                },
                unit_amount: item.price * 100
            },
            quantity: item.quantity
        }))

        line_items.push({
            price_data: {
                currency: currency,
                product_data: {
                    name: 'Delivery Charges'
                },
                unit_amount: deliveryCharge * 100
            },
            quantity: 1
        })

        const session = await stripe.checkout.sessions.create({
            success_url: `${origin}/verify?success=true&orderId=${newOrder._id}`,
            cancel_url: `${origin}/verify?success=false&orderId=${newOrder._id}`,
            line_items,
            mode: 'payment',
        })

        res.json({ success: true, session_url: session.url });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

//verify stripe payment
const verifyStripe = async (req, res) => {
    const { orderId, success, userId } = req.body;

    try {
        if (success === "true") {
            await orderModel.findByIdAndUpdate(orderId, { payment: true });
            await userModel.findByIdAndUpdate(userId, { cartData: {} });
            res.json({ success: true });
        } else {
            await orderModel.findByIdAndDelete(orderId);
            res.json({ success: false });
        }
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: error.message });
    }
}

//cancel order
const cancelOrder = async (req, res) => {
    try {
        const { orderId } = req.body;
        const userId = req.body.userId;
        
        console.log('Cancel order request:', { orderId, userId });
        
        const order = await orderModel.findById(orderId);
        
        if (!order) {
            return res.json({ success: false, message: "Order not found" });
        }
        
        // Check if order belongs to user
        if (order.userId !== userId) {
            return res.json({ success: false, message: "Unauthorized" });
        }
        
        if (order.status === "Delivered") {
            return res.json({ success: false, message: "Cannot cancel delivered order" });
        }
        
        if (order.status === "Cancelled") {
            return res.json({ success: false, message: "Order already cancelled" });
        }
        
        await orderModel.findByIdAndUpdate(orderId, { status: "Cancelled" });
        res.json({ success: true, message: "Order cancelled successfully" });
        
    } catch (error) {
        console.log('Cancel order error:', error);
        res.json({ success: false, message: error.message });
    }
}

//delete order (admin only)
const deleteOrder = async (req, res) => {
    try {
        const { orderId } = req.body;
        await orderModel.findByIdAndDelete(orderId);
        res.json({ success: true, message: "Order deleted successfully" });
    } catch (error) {
        console.log('Delete order error:', error);
        res.json({ success: false, message: error.message });
    }
}

export {verifyRazorpay, verifyStripe, placeOrder, placeOrderRazorpay, placeOrderStripe, allOrders, userOrders, updateStatus, cancelOrder, deleteOrder } 