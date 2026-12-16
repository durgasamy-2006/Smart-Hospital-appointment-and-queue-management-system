require('dotenv').config({ quiet: true });
const mongoose = require('mongoose');

mongoose.set('strictQuery', false);
const connectDB = async () => {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is missing. Add your MongoDB Atlas connection string to backend/.env');
  await mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 15000 });
  console.log(`MongoDB connected: ${mongoose.connection.name}`);
};
module.exports = { mongoose, connectDB };
