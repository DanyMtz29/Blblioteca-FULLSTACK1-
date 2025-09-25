const express = require('express')
const router = express.Router()
const {
  createBook,
  getBooks,
  getFilteredBooks,
  updateBook,
  deleteBook,
} = require('../controllers/bookController')
const { protect, isAdmin } = require('../middleware/authMiddleware')

// Solo el admin puede crear, actualizar o borrar libros
router.post('/', protect, isAdmin, createBook)
router.put('/:id', protect, isAdmin, updateBook)
router.delete('/:id', protect, isAdmin, deleteBook)

// Todos pueden consultar libros
router.get('/', getBooks)
router.get('/filter', getFilteredBooks)

module.exports = router
