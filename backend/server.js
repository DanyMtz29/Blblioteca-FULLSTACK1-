const express = require('express')
const dotenv = require('dotenv').config()
const connectDB = require('./config/database')
const { errorHandler } = require('./middleware/errorMiddleware')
const cors = require('cors')

const app = express()
connectDB()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: false }))

// Rutas
app.use('/api/categorys', require('./routes/categoryRoutes'))
app.use('/api/books', require('./routes/bookRoutes'))
app.use('/api/users', require('./routes/userRoutes'))

// Middleware de errores
app.use(errorHandler)

const PORT = process.env.PORT || 8000
app.listen(PORT, () => console.log(`Server on port ${PORT}`))

module.exports = app
