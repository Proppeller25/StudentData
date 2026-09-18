const mongoose = require('mongoose')

const StudentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  phoneNumber: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    required: true
  },
  level: {
    type: Number,
    required: true,
    min: 1,
    max: 6
  },
  dateOfBirth: {
    type: String,
    required: true
  }
},
{timestamps: true})

const Student = mongoose.model('Student', StudentSchema)

module.exports = Student