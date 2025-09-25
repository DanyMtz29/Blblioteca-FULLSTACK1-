// src/features/auth/userService.js
import axios from 'axios'

const API_URL = 'http://mdani29.jcarlos19.com:8000/api/users/reading-list/'

const addToReadingList = async (bookId, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    }
  }

  const res = await axios.post(API_URL + bookId, {}, config)
  return res.data
}

export default {
  addToReadingList
}
