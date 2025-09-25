const express = require('express')
const router = express.Router()
const {
  registerUser,
  loginUser,
  getCurrentUser,
  getReadingList,
  addToReadingList,
  removeFromReadingList
} = require('../controllers/userController')
const { protect } = require('../middleware/authMiddleware')

// Registro
router.post('/', registerUser)

// Login
router.post('/login', loginUser)

// Obtener usuario logueado
router.get('/current', protect, getCurrentUser)

// Lista por leer
router.get('/reading-list', protect, getReadingList)                     // Ver lista
router.post('/reading-list/:bookId', protect, addToReadingList)         // Agregar libro
router.delete('/reading-list/:bookId', protect, removeFromReadingList)  // Eliminar libro

module.exports = router
