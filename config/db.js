const mongoose = require('mongoose');

async function connectDB(uri) {
  if (!uri) throw new Error('MongoDB URI is required');
  await mongoose.connect(uri, {
    // useNewUrlParser, useUnifiedTopology are defaults in mongoose v6+
  });
  console.log('MongoDB connected');
}

module.exports = connectDB;
