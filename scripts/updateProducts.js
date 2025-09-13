const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');

dotenv.config();

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://shashankthipp1_db_user:BjN2meFvw2MZAOHT@cluster0.v8jjbgj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0');
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

const updateProducts = async () => {
  try {
    // Get all products
    const products = await Product.find({});
    console.log(`Found ${products.length} products to update`);

    // Update each product with new image and convert price to rupees
    for (let i = 0; i < products.length; i++) {
      const product = products[i];
      const randomId = Math.floor(Math.random() * 1000) + 1;
      
      // Convert price to rupees (multiply by 80 for rough conversion)
      const newPrice = Math.round(product.price * 80);
      
      // Update product
      await Product.findByIdAndUpdate(product._id, {
        price: newPrice,
        image: `https://picsum.photos/400/400?random=${randomId}`
      });
      
      console.log(`Updated ${product.name}: ₹${newPrice}`);
    }

    console.log('All products updated successfully!');
  } catch (error) {
    console.error('Error updating products:', error);
  }
};

const main = async () => {
  await connectDB();
  await updateProducts();
  process.exit(0);
};

main();
