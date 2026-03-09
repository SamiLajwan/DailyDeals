import mongoose from 'mongoose';
import productModel from './models/productModel.js';
import userModel from './models/userModel.js';
import orderModel from './models/orderModel.js';
import 'dotenv/config';

const viewData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    console.log('\n=== PRODUCTS ===');
    const products = await productModel.find({}).limit(5);
    console.log(`Total products: ${await productModel.countDocuments()}`);
    products.forEach(p => console.log(`- ${p.name} (₹${p.price})`));
    
    console.log('\n=== USERS ===');
    const users = await userModel.find({}).select('name email').limit(5);
    console.log(`Total users: ${await userModel.countDocuments()}`);
    users.forEach(u => console.log(`- ${u.name} (${u.email})`));
    
    console.log('\n=== ORDERS ===');
    const orders = await orderModel.find({}).limit(5);
    console.log(`Total orders: ${await orderModel.countDocuments()}`);
    orders.forEach(o => console.log(`- Order ${o._id} - ₹${o.amount} (${o.status})`));
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

viewData();