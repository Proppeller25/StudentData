const mongoose = require('mongoose')
require('dotenv').config()

const connectDB = async () => {
  try {
    const connect = await mongoose.connect(process.env.MONGO_URI)
    if (connect.ConnectionStates) console.log('MongoDB connected')
  } catch (error) {
    console.log('Error connecting MongoDB:', error)
    console.log(process.env.MONGO_URI)
  }
}

module.exports = connectDB 