import mongoose from 'mongoose';
import productModel from './models/productModel.js';
import 'dotenv/config';

const updateKurtas = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');
    
    // Update Traditional Kurta (Men's)
    await productModel.updateOne(
      { name: "Traditional Kurta" },
      {
        $set: {
          name: "Men's Traditional Kurta",
          image: [
            "https://images.unsplash.com/photo-1622445275576-721325763afe?w=500",
            "https://images.unsplash.com/photo-1564859228273-274232fdb516?w=500"
          ],
          category: "Men"
        }
      }
    );
    
    // Update Women Silk Kurta
    await productModel.updateOne(
      { name: "Women Silk Kurta" },
      {
        $set: {
          name: "Women's Silk Kurta",
          image: [
            "https://images.unsplash.com/photo-1594736797933-d0401ba2fe65?w=500",
            "https://images.unsplash.com/photo-1583391733981-24c4d5d3e0a8?w=500"
          ],
          category: "Women"
        }
      }
    );
    
    console.log('Kurta products updated successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error updating kurtas:', error);
    process.exit(1);
  }
};

updateKurtas();