const mongoose = require("mongoose");
require("dotenv").config();

const { DB_HOST, DB_NAME } = process.env;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(`mongodb://${DB_HOST}/${DB_NAME}`);
    console.log(`MongoDB conectado: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error de conexión a MongoDB: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
