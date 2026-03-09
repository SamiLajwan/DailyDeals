import mongoose from 'mongoose';
import productModel from './models/productModel.js';
import 'dotenv/config';

const sampleProducts = [
  {
    name: "Men Casual T-Shirt",
    description: "Comfortable cotton t-shirt perfect for daily wear",
    price: 599,
    image: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
      "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=500"
    ],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: true,
    date: Date.now()
  },
  {
    name: "Women Floral Dress",
    description: "Beautiful floral dress for special occasions",
    price: 1299,
    image: [
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500",
      "https://images.unsplash.com/photo-1566479179817-c0ae29273e17?w=500"
    ],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    bestseller: true,
    date: Date.now()
  },
  {
    name: "Kids Cartoon T-Shirt",
    description: "Fun cartoon printed t-shirt for kids",
    price: 399,
    image: [
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=500",
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500"
    ],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    bestseller: false,
    date: Date.now()
  },
  {
    name: "Men Denim Jeans",
    description: "Classic blue denim jeans with perfect fit",
    price: 1599,
    image: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500"
    ],
    category: "Men",
    subCategory: "Bottomwear",
    sizes: ["30", "32", "34", "36"],
    bestseller: true,
    date: Date.now()
  },
  {
    name: "Women Casual Jeans",
    description: "Comfortable and stylish jeans for women",
    price: 1399,
    image: [
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500"
    ],
    category: "Women",
    subCategory: "Bottomwear",
    sizes: ["28", "30", "32", "34"],
    bestseller: false,
    date: Date.now()
  },
  {
    name: "Winter Hoodie",
    description: "Warm and cozy hoodie for winter season",
    price: 1999,
    image: [
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500",
      "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500"
    ],
    category: "Men",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L", "XL"],
    bestseller: true,
    date: Date.now()
  },
  {
    name: "Traditional Kurta",
    description: "Elegant traditional kurta for festive occasions",
    price: 899,
    image: [
      "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=500",
      "https://images.unsplash.com/photo-1564859228273-274232fdb516?w=500"
    ],
    category: "Men",
    subCategory: "Kurta",
    sizes: ["S", "M", "L", "XL"],
    bestseller: false,
    date: Date.now()
  },
  {
    name: "Women Silk Kurta",
    description: "Premium silk kurta with intricate embroidery",
    price: 1799,
    image: [
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=500",
      "https://images.unsplash.com/photo-1583391733981-24c4d5d3e0a8?w=500"
    ],
    category: "Women",
    subCategory: "Kurta",
    sizes: ["S", "M", "L"],
    bestseller: true,
    date: Date.now()
  }
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Clear existing products
    await productModel.deleteMany({});
    console.log('Cleared existing products');
    
    // Insert sample products
    await productModel.insertMany(sampleProducts);
    console.log('Sample products added successfully!');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts();