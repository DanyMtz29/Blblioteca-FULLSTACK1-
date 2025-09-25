import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { getBooks } from '../features/books/bookSlice'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const MainDashboard = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector(state => state.auth)
  const { books, isError, message } = useSelector(state => state.book)

  const [highlighted, setHighlighted] = useState([])

  useEffect(() => {
    dispatch(getBooks())
  }, [dispatch])

  useEffect(() => {
    if (isError) toast.error(message)
  }, [isError, message])

  useEffect(() => {
    const filtered = books.filter(book => book.featured)
    setHighlighted(filtered)
  }, [books])

  const handleAddToList = async (bookId) => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      }

      await axios.post(`http://mdani29.jcarlos19.com:8000/api/users/reading-list/${bookId}`, {}, config)

      toast.success('Libro agregado a tu lista 📚')
    } catch (err) {
      console.error(err.response?.data || err.message)
      toast.error('No se pudo agregar a la lista')
    }
  }

  return (
    <section className="main-dashboard">
      <div className="welcome-box">
        <h1>📚 Bienvenido, <span>{user?.name}</span></h1>
        <p>Explora los libros destacados de la biblioteca</p>
        <div className="button-group">
          <button className="action-btn" onClick={() => navigate('/explorer')}>🔍 Explorar más libros</button>
          {user?.role === 'admin' && (
            <button className="action-btn" onClick={() => navigate('/admin/config')}>⚙️ Configuración</button>
          )}
        </div>
      </div>

      {highlighted.length === 0 ? (
        <p style={{ marginTop: '2rem' }}>No hay libros destacados por ahora.</p>
      ) : (
        <div className="book-grid">
          {highlighted.map(book => (
            <div key={book._id} className="book-card">
              <div className="book-cover">📘</div>
              <strong>{book.title}</strong>
              <p>{book.author}</p>
              <small>{book.editorial} - {book.year} - {book.format}</small>
              <button className="btn-add" onClick={() => handleAddToList(book._id)}>
                📥 Agregar a mi lista
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default MainDashboard
