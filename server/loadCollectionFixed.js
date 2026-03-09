import mongoose from 'mongoose';
import productModel from './models/productModel.js';
import 'dotenv/config';

const products = [
  {
    name: "Men Sweat Shirt",
    description: "A lightweight top wear mens sweat shirt",
    price: 700,
    image: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
      "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=500"
    ],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    bestseller: false,
    date: Date.now()
  },
  {
    name: "Men Premium Sweat Shirt",
    description: "A premium quality mens sweat shirt",
    price: 400,
    image: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500"],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    bestseller: true,
    date: Date.now()
  },
  {
    name: "Men Casual T-Shirt",
    description: "A lightweight casual mens t-shirt",
    price: 250,
    image: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
      "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=500",
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=500"
    ],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "XL"],
    bestseller: true,
    date: Date.now()
  },
  {
    name: "Men Designer T-Shirt",
    description: "A stylish designer mens t-shirt",
    price: 999,
    image: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
      "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=500"
    ],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "XXL"],
    bestseller: false,
    date: Date.now()
  },
  {
    name: "Women Traditional Kurta",
    description: "A beautiful traditional kurta for women",
    price: 560,
    image: [
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=500",
      "https://images.unsplash.com/photo-1583391733981-24c4d5d3e0a8?w=500"
    ],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "XXL"],
    bestseller: true,
    date: Date.now()
  },
  {
    name: "Women Elegant Kurta",
    description: "An elegant traditional kurta for women",
    price: 899,
    image: [
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=500",
      "https://images.unsplash.com/photo-1583391733981-24c4d5d3e0a8?w=500"
    ],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "XXL"],
    bestseller: false,
    date: Date.now()
  },
  {
    name: "Men Denim Jeans",
    description: "Classic denim jeans for men",
    price: 799,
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
    name: "Kids Mexican Dress",
    description: "A colorful Mexican style dress for kids",
    price: 399,
    image: [
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=500",
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500"
    ],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    bestseller: true,
    date: Date.now()
  },
  {
    name: "Women Winter Jacket",
    description: "A warm winter jacket for women",
    price: 599,
    image: ["https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500"],
    category: "Women",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L"],
    bestseller: true,
    date: Date.now()
  },
  {
    name: "Girls Pyjama Set",
    description: "Comfortable pyjama set for girls",
    price: 699,
    image: [
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=500",
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500"
    ],
    category: "Kids",
    subCategory: "Winterwear",
    sizes: ["S", "M"],
    bestseller: false,
    date: Date.now()
  },
  {
    name: "Solid Rayon Flared Fit Women's Kurta",
    description: "Today, the mix-and-match range has a very contemporary sensibility, and the salwar-kameez range is very ethnic, defined by an Indian crafted look, hand-block prints, and vegetable dyes.",
    price: 1800,
    image: [
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=500",
      "https://images.unsplash.com/photo-1583391733981-24c4d5d3e0a8?w=500"
    ],
    category: "Women",
    subCategory: "Kurta",
    sizes: ["S", "M", "XL"],
    bestseller: true,
    date: Date.now()
  },
  {
    name: "Women Cotton Printed Kurta",
    description: "Biba Womens A-Line Printed Kurta",
    price: 1299,
    image: [
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=500",
      "https://images.unsplash.com/photo-1583391733981-24c4d5d3e0a8?w=500"
    ],
    category: "Women",
    subCategory: "Kurta",
    sizes: ["S", "M", "XL"],
    bestseller: true,
    date: Date.now()
  },
  {
    name: "Women Cotton Printed Fitted Salwar Kurta Dupatta",
    description: "Traditional salwar-kameez with contemporary sensibility, defined by Indian crafted look, hand-block prints, and vegetable dyes.",
    price: 3000,
    image: [
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=500",
      "https://images.unsplash.com/photo-1583391733981-24c4d5d3e0a8?w=500"
    ],
    category: "Women",
    subCategory: "Kurta",
    sizes: ["S", "M", "XL", "2XL"],
    bestseller: true,
    date: Date.now()
  }
];

const loadCollection = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Clear existing products
    await productModel.deleteMany({});
    console.log('Cleared existing products');
    
    // Insert collection products
    await productModel.insertMany(products);
    console.log(`${products.length} collection products loaded successfully!`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error loading collection:', error);
    process.exit(1);
  }
};

loadCollection();