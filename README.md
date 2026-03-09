<<<<<<< HEAD
# DailyDeals - Complete E-commerce Platform

A full-stack e-commerce platform built with React, Node.js, Express, and MongoDB.

## 🚀 Features

### Frontend (Client)
- **Modern UI/UX** with Tailwind CSS
- **Responsive Design** for all devices
- **Product Catalog** with search and filtering
- **Shopping Cart** functionality
- **User Authentication** (Login/Register)
- **Order Management** and tracking
- **Multiple Payment Options** (COD, Razorpay, Stripe)
- **Product Reviews** and ratings

### Backend (Server)
- **RESTful API** with Express.js
- **MongoDB** database with Mongoose
- **JWT Authentication** for secure access
- **Image Upload** with Cloudinary
- **Payment Integration** (Razorpay & Stripe)
- **Order Management** system
- **Admin Panel** functionality

### Admin Panel
- **Product Management** (Add/Edit/Delete)
- **Order Management** and status updates
- **User Management**
- **Dashboard** with analytics
- **Inventory Management**

## 🛠️ Tech Stack

**Frontend:**
- React 18
- React Router DOM
- Tailwind CSS
- Axios
- React Toastify
- React Icons

**Backend:**
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Bcrypt for password hashing
- Multer for file uploads
- Cloudinary for image storage

**Payment Gateways:**
- Razorpay
- Stripe

## 📦 Installation

### Prerequisites
- Node.js (v16 or higher)
- MongoDB
- Cloudinary account
- Razorpay account (optional)
- Stripe account (optional)

### 1. Clone the repository
```bash
git clone <repository-url>
cd DailyDeals
```

### 2. Install dependencies

**Server:**
```bash
cd server
npm install
```

**Client:**
```bash
cd client
npm install
```

**Admin:**
```bash
cd admin
npm install
```

### 3. Environment Variables

**Server (.env):**
```env
MONGODB_URI=your_mongodb_connection_string
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_SECRET=your_cloudinary_secret
CLOUDINARY_NAME=your_cloudinary_name
JWT_SECRET=your_jwt_secret
ADMIN_EMAIL=admin@dailydeals.com
ADMIN_PASSWORD=your_admin_password
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
```

**Client (.env):**
```env
VITE_BACKEND_URL=http://localhost:4000
VITE_RAZORPAY_KEY_ID=your_razorpay_key_id
```

**Admin (.env):**
```env
VITE_BACKEND_URL=http://localhost:4000
```

## 🚀 Running the Application

### Option 1: Use the startup script (Windows)
```bash
start-local.bat
```

### Option 2: Manual startup

**1. Start the server:**
```bash
cd server
npm start
```

**2. Start the client:**
```bash
cd client
npm run dev
```

**3. Start the admin panel:**
```bash
cd admin
npm run dev
```

## 🌐 Access URLs

- **Client (Main Website):** http://localhost:5173
- **Admin Panel:** http://localhost:5174
- **Backend API:** http://localhost:4000

## 📱 API Endpoints

### Products
- `GET /api/product/list` - Get all products
- `POST /api/product/add` - Add new product (Admin)
- `POST /api/product/remove` - Remove product (Admin)
- `POST /api/product/single` - Get single product

### Users
- `POST /api/user/register` - User registration
- `POST /api/user/login` - User login
- `POST /api/user/admin` - Admin login

### Cart
- `POST /api/cart/get` - Get user cart
- `POST /api/cart/add` - Add to cart
- `POST /api/cart/update` - Update cart

### Orders
- `POST /api/order/cod` - Place COD order
- `POST /api/order/razorpay` - Place Razorpay order
- `POST /api/order/stripe` - Place Stripe order
- `POST /api/order/userorders` - Get user orders
- `POST /api/order/list` - Get all orders (Admin)
- `POST /api/order/status` - Update order status (Admin)

## 🔧 Development

### Code Structure
```
DailyDeals/
├── client/          # React frontend
├── server/          # Node.js backend
├── admin/           # Admin panel
└── start-local.bat  # Startup script
```

### Key Features Implemented
- ✅ User Authentication & Authorization
- ✅ Product Management
- ✅ Shopping Cart
- ✅ Order Management
- ✅ Payment Integration (COD, Razorpay, Stripe)
- ✅ Admin Panel
- ✅ Image Upload
- ✅ Responsive Design
- ✅ Error Handling
- ✅ Loading States

## 🚀 Deployment

### Frontend (Vercel/Netlify)
1. Build the client: `npm run build`
2. Deploy the `dist` folder

### Backend (Railway/Heroku)
1. Set environment variables
2. Deploy the server folder

### Database (MongoDB Atlas)
1. Create MongoDB cluster
2. Update connection string

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, email support@dailydeals.com or create an issue in the repository.

---

**Built with ❤️ by DailyDeals Team**
=======
# DailyDeals
DailyDeals is a full-stack e-commerce web application built using the MERN stack (MongoDB, Express.js, React.js, Node.js). It features secure JWT authentication, product catalog, cart management, and order processing with multiple payment options including Razorpay, Stripe, and COD. Includes an admin dashboard for product and order management.
>>>>>>> 18db6c874c3fc35af4f088b0897a7deff87b519b
