import axios from 'axios'

const API_URL = 'http://mdani29.jcarlos19.com:8000/api/books/'

// Create book
const createBook = async (bookData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
  const response = await axios.post(API_URL, bookData, config)
  return response.data
}

// Get all books
const getBooks = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
  const response = await axios.get(API_URL, config)
  return response.data
}

// Delete book
const deleteBook = async (id, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
  const response = await axios.delete(API_URL + id, config)
  return response.data
}

// UPDATE BOOK
const updateBook = async (id, bookData, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    }
  }
  const response = await axios.put(API_URL+ id, bookData, config)
  return response.data
}

const bookService = {
  createBook,
  getBooks,
  deleteBook,
  updateBook,
}

export default bookService
