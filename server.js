const Express = require('express')
const connectDB = require('./config/connect')
const app = Express()
app.use(Express.json())
const PORT = process.env.PORT || 3000
const studentRoutes = require('./routes/studentRoute')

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
app.use('/api/v1', studentRoutes)
app.listen(PORT, () => {
  connectDB()
  console.log(`Server is running on http://localhost:${PORT}`)
})