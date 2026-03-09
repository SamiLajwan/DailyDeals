import mongoose from 'mongoose';
import productModel from './models/productModel.js';
import 'dotenv/config';

const products = [
  {
    name: "Men sweat shirt",
    description: "A lightweight top wear mens sweat shirt",
    price: 700,
    image: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
      "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=500"
    ],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 1716634345448,
    bestseller: false,
  },
  {
    name: "Men sweat shirt",
    description: "A lightweight top wear mens sweat shirt",
    price: 400,
    image: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500"],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "L"],
    date: 1716634345448,
    bestseller: true,
  },
  {
    _id: "aaaac",
    name: "Men t-shirt",
    description: "A lightweight top wear mens t-shirt",
    price: 250,
    image: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
      "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=500",
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=500"
    ],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "XL"],
    date: 1716634345448,
    bestseller: true,
  },
  {
    _id: "aaaad",
    name: "Men t-shirt",
    description: "A lightweight top wear mens t-shirt",
    price: 999,
    image: [
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500",
      "https://images.unsplash.com/photo-1583743814966-8936f37f4678?w=500",
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=500"
    ],
    category: "Men",
    subCategory: "Topwear",
    sizes: ["S", "M", "XXL"],
    date: 1716634345448,
    bestseller: false,
  },
  {
    _id: "aaaae",
    name: "Women kurta",
    description: "A beautiful traditional kurta for women",
    price: 560,
    image: [
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=500",
      "https://images.unsplash.com/photo-1583391733981-24c4d5d3e0a8?w=500",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500"
    ],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "XXL"],
    date: 1716634345448,
    bestseller: true,
  },
  {
    _id: "aaaaf",
    name: "Womens kurta",
    description: "A beautiful traditional kurta for women",
    price: 899,
    image: [
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=500",
      "https://images.unsplash.com/photo-1583391733981-24c4d5d3e0a8?w=500"
    ],
    category: "Women",
    subCategory: "Topwear",
    sizes: ["S", "M", "XXL"],
    date: 1716634345448,
    bestseller: false,
  },
  {
    _id: "aaaag",
    name: "Mens Jeans",
    description: "Classic denim jeans for men",
    price: 799,
    image: [
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500",
      "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500",
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
      "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500"
    ],
    category: "Men",
    subCategory: "Bottomwear",
    sizes: ["S", "M", "XXL"],
    date: 1716634345448,
    bestseller: true,
  },
  {
    _id: "aaaah",
    name: "Kids Mexi Dress",
    description: "A colorful dress for kids",
    price: 399,
    image: [
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=500",
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500",
      "https://images.unsplash.com/photo-1566479179817-c0ae29273e17?w=500"
    ],
    category: "Kids",
    subCategory: "Topwear",
    sizes: ["S", "M", "XXL"],
    date: 1716634345448,
    bestseller: true,
  },
  {
    _id: "aaaai",
    name: "Women jacket",
    description: "A warm winter jacket for women",
    price: 599,
    image: ["https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=500"],
    category: "Women",
    subCategory: "Winterwear",
    sizes: ["S", "M", "L"],
    date: 1716634345448,
    bestseller: true,
  },
  {
    _id: "aaaaj",
    name: "Pyjama set for girls",
    description: "Comfortable pyjama set for kids",
    price: 699,
    image: [
      "https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=500",
      "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500",
      "https://images.unsplash.com/photo-1566479179817-c0ae29273e17?w=500"
    ],
    category: "Kids",
    subCategory: "Winterwear",
    sizes: ["S", "M"],
    date: 1716634345448,
    bestseller: false,
  },
  {
    _id: "aaaak",
    name: "Solid Rayon Flared Fit Women's Kurta",
    description: "Today, the mix-and-match range has a very contemporary sensibility, and the salwar-kameez range is very ethnic, defined by an Indian crafted look, hand-block prints, and vegetable dyes. Indian handlooms with traditional embroideries and other techniques are applied in producing the garments.",
    price: 1800,
    image: [
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=500",
      "https://images.unsplash.com/photo-1583391733981-24c4d5d3e0a8?w=500",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500",
      "https://images.unsplash.com/photo-1566479179817-c0ae29273e17?w=500"
    ],
    category: "Women",
    subCategory: "Kurta",
    sizes: ["S", "M", "XL"],
    date: 1716634345448,
    bestseller: true,
  },
  {
    _id: "aaaal",
    name: "Women Cotton Printed Kurta",
    description: "Biba Womens A_Line Printed Kurta",
    price: 1299,
    image: [
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=500",
      "https://images.unsplash.com/photo-1583391733981-24c4d5d3e0a8?w=500",
      "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500",
      "https://images.unsplash.com/photo-1566479179817-c0ae29273e17?w=500"
    ],
    category: "Women",
    subCategory: "Kurta",
    sizes: ["S", "M", "XL"],
    date: 1716634345448,
    bestseller: true,
  },
  {
    _id: "aaaam",
    name: "Women Cotton Printed Fitted Salwar Kurta Dupatta",
    description: "Today, the mix-and-match range has a very contemporary sensibility, and the salwar-kameez range is very ethnic, defined by an Indian crafted look, hand-block prints, and vegetable dyes. Indian handlooms with traditional embroideries and other techniques are applied in producing the garments.",
    price: 3000,
    image: [
      "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=500",
      "https://images.unsplash.com/photo-1583391733981-24c4d5d3e0a8?w=500"
    ],
    category: "Women",
    subCategory: "Kurta",
    sizes: ["S", "M", "XL", "2XL"],
    date: 1716634345448,
    bestseller: true,
  },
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
    console.log('Collection products loaded successfully!');
    
    process.exit(0);
  } catch (error) {
    console.error('Error loading collection:', error);
    process.exit(1);
  }
};

loadCollection();