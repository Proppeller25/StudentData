const router = require('express').Router()
const { addStudent, getStudents, updateStudent, getStudent, deleteStudent } = require('../controllers/studentController')

router.post('/student', addStudent)
router.get('/students', getStudents)
router.get('/student/:id', getStudent)
router.put('/student/:id', updateStudent)
router.delete('/student/:id', deleteStudent)

module.exports = router