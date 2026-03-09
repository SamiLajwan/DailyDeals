import mongoose from 'mongoose';
import productModel from './models/productModel.js';
import 'dotenv/config';

const fixImages = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Fix Traditional Kurta images
    await productModel.updateOne(
      { name: "Traditional Kurta" },
      {
        $set: {
          image: [
            "https://images.unsplash.com/photo-1622445275576-721325763afe?w=500",
            "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=500"
          ]
        }
      }
    );
    
    // Fix Women Silk Kurta images
    await productModel.updateOne(
      { name: "Women Silk Kurta" },
      {
        $set: {
          image: [
            "https://images.unsplash.com/photo-1583391733981-24c4d5d3e0a8?w=500",
            "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=500"
          ]
        }
      }
    );
    
    console.log('Images fixed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error fixing images:', error);
    process.exit(1);
  }
};

fixImages();