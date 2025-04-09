import express from "express";
import {placeOrder, placeOrderRazorpay, allOrders, userOrders, updateStatus, verifyRazorpay} from '../controllers/orderController.js'
import adminAuth from "../middleware/adminAuth.js"
import authUser from "../middleware/cartAuth.js";

const orderRouter = express.Router();

//Admin feature
orderRouter.post('/list', adminAuth, allOrders)
orderRouter.post('/status', adminAuth, updateStatus)

//Payment feature
orderRouter.post('/cod', authUser, placeOrder)  
orderRouter.post('/razorpay', authUser, placeOrderRazorpay)

//User feature
orderRouter.post('/userorders', authUser, userOrders)

//verify payment
orderRouter.post('/verifyRazorpay', authUser, verifyRazorpay)
export default orderRouter