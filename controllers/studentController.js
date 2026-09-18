const Student = require('../models/students')

function calculateAge(dateOfBirth) {
  const [day, month, year] = dateOfBirth.split('-')
  const dob = new Date(`${year}-${month}-${day}`)
  const today = new Date()
  let age = today.getFullYear() - dob.getFullYear()
  const monthDiff = today.getMonth() - dob.getMonth()

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) age--

  return age
}

const addStudent = async (req, res) => {
  try {
    //dateOfBirth should be dd-mm-yy
    //level should be a number between 1 and 6
    const {name, email, phoneNumber, level, dateOfBirth} = req.body
    if(!name || !email || !phoneNumber || !dateOfBirth || !level)
      return res.status(400).json({success: false, message: 'Insufficient details'})

    if(level < 1 || level > 6)
      return res.status(400).json({success: false, message: 'Level should be between 1 and 6'})

    const foundStudent = await Student.findOne({ name })

    if(foundStudent) 
      return res.status(409).json({success: false, message: 'This student already exists', data: foundStudent})
    
    const newStudent = {
      name,
      email,
      phoneNumber,
      age: calculateAge(dateOfBirth),
      level,
      dateOfBirth
    }

    const savedStudent = await Student.create(newStudent)
    return res.status(201).json({success: true, message: `Student data for ${name} added successfully`})
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Server Error'
    })
  }
  
}

const getStudents = async (req, res) => {
  try {
    const students = await Student.find()
    return res.status(200).json({success: true, data: students})
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Server Error'
    })
  }
}


const updateStudent = async (req, res) => {
  try {
    const {name, email, phoneNumber, dateOfBirth, level} = req.body
    const {id} = req.params
    if(!id) 
      return res.status(400).json({success: false, message: 'Missing required credentials'})
    
    const foundStudent = await Student.findById(id)

    //error handling for noStudent found
    if(!foundStudent) 
      return res.status(404).json({success: false, message: "Student's Data does not exist"})

    if(level && (level < 1 || level > 6))
      return res.status(400).json({success: false, message: 'Level should be between 1 and 6'})

    //check for which data is to be updated
    await Student.findByIdAndUpdate(id, req.body, {new: true, runValidators: true})
    
    return res.status(200).json({success: true, message: 'Student data updated successfully'})
  } catch (error) {
   return res.status(500).json({
    success: false,
    message: error.message || 'Server Error'
   }) 
  }
}

const getStudent = async (req, res) => {
  try {
    const {id} = req.params
    
    if(!id) return res.status(400).json({success: false, message: 'Missing required parameters'})
    
    const foundStudent = await Student.findById(id)

    if(!foundStudent) return res.status(404).json({success: false, message: "Student's Data does not exist"})

    return res.status(200).json({success: true, data: foundStudent})
  } catch (error) {
    return res.status(500).json({
      success: false, 
      message: error.message || 'Server error'
    })
  }
}

const deleteStudent = async (req, res) => {
  try {
    const {id} = req.params
    if(!id) return res.status(400).json({success: false, message: 'Missing required parameters'})

    const foundStudent = await Student.findById(id)

    if(!foundStudent) return res.status(404).json({success: false, message: "Student's Data does not exist"})
    
    await Student.findByIdAndDelete(id)
    return res.status(200).json({success: true, message: 'Data deleted successfully'})
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Server Error'
    })
  }
}

module.exports = {
  addStudent,
  getStudents,
  updateStudent,
  getStudent,
  deleteStudent
}