const mongoose = require('mongoose');

let connection;
module.exports = async function connectDatabase() {
  if (connection) return connection;
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not configured. Copy .env.example to .env and add your Atlas URI.');
  connection = mongoose.connect(process.env.MONGODB_URI, { serverSelectionTimeoutMS: 8000 });
  await connection;
  return connection;
};
