import express from "express";
import {placeOrder, placeOrderRazorpay, placeOrderStripe, allOrders, userOrders, updateStatus, verifyRazorpay, verifyStripe, cancelOrder, deleteOrder} from '../controllers/orderController.js'
import adminAuth from "../middleware/adminAuth.js"
import authUser from "../middleware/cartAuth.js";

const orderRouter = express.Router();

//Admin feature
orderRouter.post('/list', adminAuth, allOrders)
orderRouter.post('/status', adminAuth, updateStatus)
orderRouter.post('/delete', adminAuth, deleteOrder)

//Payment feature
orderRouter.post('/cod', authUser, placeOrder)  
orderRouter.post('/razorpay', authUser, placeOrderRazorpay)
orderRouter.post('/stripe', authUser, placeOrderStripe)

//User feature
orderRouter.post('/userorders', authUser, userOrders)
orderRouter.post('/cancel', authUser, cancelOrder)

//verify payment
orderRouter.post('/verifyRazorpay', authUser, verifyRazorpay)
orderRouter.post('/verifyStripe', authUser, verifyStripe)
export default orderRouter