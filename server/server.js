import express from "express"
import cors from 'cors'
import "dotenv/config"
import connectDB from "./config/mongodb.js"
import connectCloudinary from "./config/cloudinary.js"
import userRouter from "./routes/userRoute.js"
import productRouter from "./routes/productRoute.js"
import cartRouter from "./routes/cartRoute.js"
import orderRouter from "./routes/orderRoute.js"



//App config
const app = express()
const port = process.env.PORT || 4000
connectDB()
connectCloudinary()


//Middlewares
app.use(express.json())
app.use(cors()) 


//api endpoints 
app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/order', orderRouter)


app.get("/", (req,res)=>{
    res.send("API WORKING..")
})



const server = app.listen(port, ()=> console.log("server started on port : " + port))

// Handle server errors
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${port} is already in use. Please kill the existing process or use a different port.`)
    process.exit(1)
  } else {
    console.error('Server error:', err)
    process.exit(1)
  }
})

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err)
  process.exit(1)
})

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err)
  process.exit(1)
})