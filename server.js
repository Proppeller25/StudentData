const Express = require('express')
const connectDB = require('./config/connect')
const app = Express()
const fs = require('fs')
const path = require('path')
app.use(Express.json())
const PORT = process.env.PORT || 3000
const studentRoutes = require('./routes/studentRoute')

const STUDENTS_FILE = path.join(__dirname, 'students.json')

function readStudents() {
  if (!fs.existsSync(STUDENTS_FILE)) return []
  const data = fs.readFileSync(STUDENTS_FILE, 'utf-8')
  try {
    return JSON.parse(data)
  } catch {
    return []
  }
}

function writeStudents(students) {
  fs.writeFileSync(STUDENTS_FILE, JSON.stringify(students, null, 2))
}


app.post('/students', (req, res) => {
  const { firstName, lastName, level, dateOfBirth, email, phoneNumber, gender } = req.body
  if (!firstName || !lastName || !email || !level || !phoneNumber || !dateOfBirth || !gender) {
    return res.status(400).json({ success: false, message: 'Missing required fields.' })
  }

  if(gender && !['male', 'female'].includes(gender.toLowerCase())) {
    return res.status(400).json({ success: false, message: 'Invalid gender value. Must be "male" or "female".' })
  }
  const students = readStudents()
  
  if (students.some(u => u.email.toLowerCase() === email.toLowerCase())) {
    return res.status(409).json({ success: false, message: 'Email already used' })
  }
  if (students.some(u => u.phoneNumber === phoneNumber)) {
    return res.status(409).json({ success: false, message: 'Phone number already used' })
  }
  const newStudent = { id: students.length + 1, name: firstName + ' ' + lastName, level, age: calculateAge(dateOfBirth), dateOfBirth, email, phoneNumber, gender }
  students.push(newStudent)
  writeStudents(students)
  res.status(201).json({ success: true, student: newStudent })
})

app.get('/students', (_req, res) => {
  const students = readStudents()
  res.status(200).json({ success: true, students })
})

app.get('/students/:id', (req, res) => {
  const {id} = req.params
  if(!id)
    return res.status(400).json({success: 'false', message: 'Missing required credentials'})

  const students = readStudents()
  const foundStudent = students.find(student => student.id === Number(id))

  if(!foundStudent) 
    return res.status(404).json({success: 'false', message: 'No student record found', id})

  return res.status(200).json({success: 'true', student: foundStudent})
})

app.delete('/students/:id', (req, res) => {
  const {id} = req.params
  if(!id)
    return res.status(400).json({success: 'false', message: 'Missing required credentials'})

  const students = readStudents()
  const studentIndex = students.findIndex(student => student.id === Number(id))

  if(studentIndex === -1)
    return res.status(404).json({success: 'false', message: 'No student record found', id})

  const newStudents = students.filter(student => student.id !== Number(id))
  writeStudents(newStudents)
  res.status(200).json({success: 'true', message: 'Student deleted successfully'})
})

app.put('/students/:id', (req, res) => {
  const {id} = req.params
  const { firstName, lastName, level, dateOfBirth, email, phoneNumber, gender } = req.body

  if(!id)
    return res.status(400).json({success: 'false', message: 'Missing required credentials'})

   if(gender && !['male', 'female'].includes(gender.toLowerCase())) {
    return res.status(400).json({ success: false, message: 'Invalid gender value. Must be "male" or "female".' })
  }

  const students = readStudents()
  const studentIndex = students.findIndex(student => student.id === Number(id))

  if(studentIndex === -1)
    return res.status(404).json({success: 'false', message: 'No student record found', id})

  // Update the student's information
  students[studentIndex] = { ...students[studentIndex], name: firstName && lastName ? `${firstName} ${lastName}` : students[studentIndex].name , level: level || students[studentIndex].level, dateOfBirth: dateOfBirth || students[studentIndex].dateOfBirth, email: email || students[studentIndex].email, phoneNumber: phoneNumber || students[studentIndex].phoneNumber, gender: gender || students[studentIndex].gender }
  writeStudents(students)
  res.status(200).json({success: 'true', message: 'Student updated successfully'})
})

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
app.get('/', (_req, res) => {
  res.send('TS Academy API is running')
})

// let students = [{
//   id: 1,
//   name: 'Amina Yusuf',
//   email: 'amina.yusuf@example.com',
//   phoneNumber: '08012345678',
//   age: calculateAge('14-03-2018'),
//   level: 2,
//   dateOfBirth: '14-03-2018',
//   gender: 'female'
// }, {
//   id: 2,
//   name: 'Chinedu Okafor',
//   email: 'chinedu.okafor@example.com',
//   phoneNumber: '08123456789',
//   age: calculateAge('02-08-2016'),
//   level: 4,
//   dateOfBirth: '02-08-2016',
//   gender: 'male'
// }, {
//   id: 3,
//   name: 'Zainab Ibrahim',
//   email: 'zainab.ibrahim@example.com',
//   phoneNumber: '07098765432',
//   age: calculateAge('18-11-2019'),
//   level: 1,
//   dateOfBirth: '18-11-2019',
//   gender: 'female'
// }, {
//   id: 4,
//   name: 'Tunde Adebayo',
//   email: 'tunde.adebayo@example.com',
//   phoneNumber: '09011223344',
//   age: calculateAge('10-05-2017'),
//   level: 3,
//   dateOfBirth: '10-05-2017',
//   gender: 'male'
// }] // in memory students Data for testing

//add a new student
app.use('/api/v1', studentRoutes)
app.listen(PORT, () => {
  // connectDB()
  console.log(`Server is running on http://localhost:${PORT}`)
})