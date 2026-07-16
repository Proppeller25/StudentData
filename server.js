const Express = require('express')
const app = Express()
app.use(Express.json())
const PORT = process.env.PORT || 3000

function calculateAge(dateOfBirth) {
  const [day, month, year] = dateOfBirth.split('-')
  const dob = new Date(`${year}-${month}-${day}`)
  const today = new Date()
  let age = today.getFullYear() - dob.getFullYear()
  const monthDiff = today.getMonth() - dob.getMonth()

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) age--

  return age
}

//check if server is up
app.get('/', (req, res) => {
  res.send('TS Academy API is running')
})

let students = [{
  id: 1,
  name: 'Amina Yusuf',
  email: 'amina.yusuf@example.com',
  phoneNumber: '08012345678',
  age: calculateAge('14-03-2018'),
  level: 2,
  dateOfBirth: '14-03-2018'
}, {
  id: 2,
  name: 'Chinedu Okafor',
  email: 'chinedu.okafor@example.com',
  phoneNumber: '08123456789',
  age: calculateAge('02-08-2016'),
  level: 4,
  dateOfBirth: '02-08-2016'
}, {
  id: 3,
  name: 'Zainab Ibrahim',
  email: 'zainab.ibrahim@example.com',
  phoneNumber: '07098765432',
  age: calculateAge('18-11-2019'),
  level: 1,
  dateOfBirth: '18-11-2019'
}, {
  id: 4,
  name: 'Tunde Adebayo',
  email: 'tunde.adebayo@example.com',
  phoneNumber: '09011223344',
  age: calculateAge('10-05-2017'),
  level: 3,
  dateOfBirth: '10-05-2017'
}] // in memory students Data for testing

//add a new student
app.post('/api/students', (req, res) => {
  try {
    //dateOfBirth should be dd-mm-yy
    //level should be a number between 1 and 6
    const {name, email, phoneNumber, level, dateOfBirth} = req.body
    if(!name || !email || !phoneNumber || !dateOfBirth || !level)
      return res.status(400).json({success: false, message: 'Insufficient details'})

    if(level < 1 || level > 6)
      return res.status(400).json({success: false, message: 'Level should be between 1 and 6'})

    const foundStudent = students.find(student => `${student.name}` === `${name}`)

    if(foundStudent) 
      return res.status(409).json({success: false, message: 'This student already exists', data: foundStudent})
    
    const newStudent = {
      id: Date.now(),
      name,
      email,
      phoneNumber,
      age: calculateAge(dateOfBirth),
      level,
      dateOfBirth
    }

    students.push(newStudent)
    return res.status(201).json({success: true, data: newStudent})
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Server Error'
    })
  }
  
})

app.get('/api/students', (req, res) => {
  try {
    return res.status(200).json({success: true, data: students})
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Server Error'
    })
  }
})



app.put('/api/students/:id', (req, res) => {
  try {
    const {name, email, phoneNumber, dateOfBirth, level} = req.body
    const {id} = req.params
    if(!id) 
      return res.status(400).json({success: false, message: 'Missing required credentials'})
    
    const foundStudent = students.find(student => `${student.id}` === `${id}`)

    //error handling for noStudent found
    if(!foundStudent) 
      return res.status(404).json({success: false, message: "Student's Data does not exist"})

    if(level && (level < 1 || level > 6))
      return res.status(400).json({success: false, message: 'Level should be between 1 and 6'})

    //check for which data is to be updated
    if(name) foundStudent.name = name
    if(email) foundStudent.email = email
    if(phoneNumber) foundStudent.phoneNumber = phoneNumber
    if(dateOfBirth) {
      foundStudent.dateOfBirth = dateOfBirth
      foundStudent.age = calculateAge(dateOfBirth)
    }
    if(level) foundStudent.level = level

    return res.status(200).json({success: true, updated: {name, email, phoneNumber, dateOfBirth, level}})
  } catch (error) {
   return res.status(500).json({
    success: false,
    message: error.message || 'Server Error'
   }) 
  }
})

app.get('/api/students/:id', (req, res) => {
  try {
    const {id} = req.params
    
    if(!id) return res.status(400).json({success: false, message: 'Missing required parameters'})
    
    const foundStudent = students.find(student => `${student.id}` === `${id}`)

    if(!foundStudent) return res.status(404).json({success: false, message: "Student's Data does not exist"})

    return res.status(200).json({success: true, data: foundStudent})
  } catch (error) {
    return res.status(500).json({
      success: false, 
      message: error.message || 'Server error'
    })
  }
})

app.delete('/api/students/:id', (req, res) => {
  try {
    const {id} = req.params
    if(!id) return res.status(400).json({success: false, message: 'Missing required parameters'})

    const foundStudent = students.find(student => `${student.id}` === `${id}`)

    if(!foundStudent) return res.status(404).json({success: false, message: "Student's Data does not exist"})
    
    students = students.filter(student => `${student.id}` !== `${id}`)
    return res.status(200).json({success: true, message: 'Data deleted successfully'})
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message || 'Server Error'
    })
  }
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})