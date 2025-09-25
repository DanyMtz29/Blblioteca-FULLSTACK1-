const request = require('supertest')
const app = require('../../server')
const mongoose = require('mongoose')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')

const User = require('../../models/userModel')
const Book = require('../../models/bookModel')
const Category = require('../../models/categoryModel')

let token

describe('Book Routes', () => {
  beforeAll(async () => {
    await mongoose.connect(process.env.MONGO_URI)
  })

  afterAll(async () => {
    await mongoose.connection.close()
  })

  // afterEach(async () => {
  //   await User.deleteMany()
  //   await Book.deleteMany()
  //   await Category.deleteMany()
  // })

  test('Debe crear un libro si hay categoría válida y el usuario es admin', async () => {
    // Crear usuario admin directamente en la base de datos
    const password = await bcrypt.hash('123456', 10)
    const adminUser = await User.create({
      name: 'AdminTester',
      email: 'admin@libros.com',
      password,
      role: 'admin'
    })

    // Generar token manualmente
    token = jwt.sign({ id: adminUser._id }, process.env.JWT_SECRET, { expiresIn: '5d' })

    // Crear categoría requerida
    const categoria = await Category.create({ name: 'Fantasía' })

    const libro = {
      title: 'El nombre del viento',
      author: 'Patrick Rothfuss',
      editorial: 'Plaza & Janés',
      year: '2007',
      language: 'Español',
      format: 'Físico',
      tags: 'fantasía, magia',
      category: 'Fantasía',
      featured: true
    }

    const res = await request(app)
      .post('/api/books/')
      .set('Authorization', `Bearer ${token}`)
      .send(libro)

    expect(res.statusCode).toBe(201)
    expect(res.body.title).toBe(libro.title)
    expect(res.body.tags).toContain('fantasía')
  })
})
