const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    console.warn('MONGO_URI is missing. Starting without MongoDB. Add it to Backend/.env for full database support.');
    return null;
  }

  try {
    mongoose.set('strictQuery', true);
    const connection = await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 5000
    });
    console.log(`MongoDB connected: ${connection.connection.host}`);
    return connection;
  } catch (error) {
    console.warn(`MongoDB unavailable, starting server in fallback mode: ${error.message}`);
    return null;
  }
};

module.exports = connectDB;
