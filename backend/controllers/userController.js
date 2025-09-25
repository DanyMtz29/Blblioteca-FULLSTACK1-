const asyncHandler = require('express-async-handler')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const User = require('../models/userModel')
const Book = require('../models/bookModel')

// Registrar nuevo usuario
const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body

  if (!name || !email || !password) {
    res.status(400)
    throw new Error('Todos los campos son obligatorios')
  }

  const userExists = await User.findOne({ email })
  if (userExists) {
    res.status(400)
    throw new Error('El usuario ya existe')
  }

  const salt = await bcrypt.genSalt(10)
  const hashedPassword = await bcrypt.hash(password, salt)

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: role || 'user'
  })

  if (user) {
    res.status(201).json({
      _id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id)
    })
  } else {
    res.status(400)
    throw new Error('Datos de usuario inválidos')
  }
})

// Login de usuario
const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body
  const user = await User.findOne({ email })

  if (user && (await bcrypt.compare(password, user.password))) {
    res.json({
      _id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      token: generateToken(user._id)
    })
  } else {
    res.status(400)
    throw new Error('Credenciales inválidas')
  }
})

// Obtener usuario actual
const getCurrentUser = asyncHandler(async (req, res) => {
  const { _id, name, email, role } = await User.findById(req.user.id)
  res.status(200).json({ id: _id, name, email, role })
})

// Obtener lista de lectura del usuario
const getReadingList = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).populate('readingList')
  res.status(200).json(user.readingList)
})

// Agregar un libro a la lista de lectura
const addToReadingList = asyncHandler(async (req, res) => {
  const bookId = req.params.bookId
  const user = await User.findById(req.user.id)

  if (!user.readingList.includes(bookId)) {
    user.readingList.push(bookId)
    await user.save()
  }

  res.status(200).json({ message: 'Libro agregado a la lista por leer' })
})

// Quitar un libro de la lista de lectura
const removeFromReadingList = asyncHandler(async (req, res) => {
  const bookId = req.params.bookId
  const user = await User.findById(req.user.id)

  user.readingList = user.readingList.filter(id => id.toString() !== bookId)
  await user.save()

  res.status(200).json({ message: 'Libro eliminado de la lista por leer' })
})

// Generar token JWT
const generateToken = id => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '5d' })
}

module.exports = {
  registerUser,
  loginUser,
  getCurrentUser,
  getReadingList,
  addToReadingList,
  removeFromReadingList,
}
