import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import bookService from './bookService'

// Obtener user token
const getToken = (thunkAPI) => thunkAPI.getState().auth.user.token

const initialState = {
  books: [],
  isLoading: false,
  isSuccess: false,
  isError: false,
  message: ''
}

// Crear libro
export const createBook = createAsyncThunk('books/create', async (bookData, thunkAPI) => {
  try {
    return await bookService.createBook(bookData, getToken(thunkAPI))
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.toString()
    return thunkAPI.rejectWithValue(message)
  }
})

// Obtener todos los libros
export const getBooks = createAsyncThunk('books/getAll', async (_, thunkAPI) => {
  try {
    return await bookService.getBooks(getToken(thunkAPI))
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.toString()
    return thunkAPI.rejectWithValue(message)
  }
})

// Eliminar libro
export const deleteBook = createAsyncThunk('books/delete', async (id, thunkAPI) => {
  try {
    return await bookService.deleteBook(id, getToken(thunkAPI))
  } catch (error) {
    const message = error.response?.data?.message || error.message || error.toString()
    return thunkAPI.rejectWithValue(message)
  }
})

export const updateBook = createAsyncThunk(
  'books/update',
  async ({ id, bookData }, thunkAPI) => {
    try {
      return await bookService.updateBook(id, bookData, getToken(thunkAPI))
    } catch (error) {
      const message = error.response?.data?.message || error.message || error.toString()
      return thunkAPI.rejectWithValue(message)
    }
  }
)


const bookSlice = createSlice({
  name: 'book',
  initialState,
  reducers: {
    resetBook: (state) => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(createBook.pending, (state) => { state.isLoading = true })
      .addCase(createBook.fulfilled, (state, action) => {
        state.isLoading = false
        state.isSuccess = true
        state.books.push(action.payload)
      })
      .addCase(createBook.rejected, (state, action) => {
        state.isLoading = false
        state.isError = true
        state.message = action.payload
      })

      .addCase(getBooks.pending, (state) => { state.isLoading = true })
      .addCase(getBooks.fulfilled, (state, action) => {
        state.isLoading = false
        state.isSuccess = true
        state.books = action.payload
      })
      .addCase(getBooks.rejected, (state, action) => {
        state.isLoading = false
        state.isError = true
        state.message = action.payload
      })

      .addCase(deleteBook.pending, (state) => { state.isLoading = true })
      .addCase(deleteBook.fulfilled, (state, action) => {
        state.isLoading = false
        state.isSuccess = true
        state.books = state.books.filter(b => b._id !== action.payload.id)
      })
      .addCase(deleteBook.rejected, (state, action) => {
        state.isLoading = false
        state.isError = true
        state.message = action.payload
      })
      .addCase(updateBook.pending, (state) => {
        state.isLoading = true
      })
      .addCase(updateBook.fulfilled, (state, action) => {
        state.isLoading = false
        state.isSuccess = true
        // reemplaza el libro actualizado en el arreglo
        state.books = state.books.map(b => b._id === action.payload._id ? action.payload : b)
      })
      .addCase(updateBook.rejected, (state, action) => {
        state.isLoading = false
        state.isError = true
        state.message = action.payload
      })
  }
})

export const { resetBook } = bookSlice.actions
export default bookSlice.reducer
