import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'


const ReadingList = () => {
  const { user } = useSelector(state => state.auth)
  const navigate = useNavigate()
  const [list, setList] = useState([])

  useEffect(() => {
    if (!user) {
      navigate('/login')
    } else {
      const fetchList = async () => {
        try {
          const res = await axios.get('http://mdani29.jcarlos19.com:8000/api/users/reading-list', {
            headers: {
              Authorization: `Bearer ${user.token}`
            }
          })
          setList(res.data)
        } catch (err) {
          console.error('Error al obtener lista', err)
          toast.error('No se pudo cargar la lista')
        }
      }
      fetchList()
    }
  }, [user, navigate])

  const handleDelete = async (bookId) => {
    try {
      await axios.delete(`http://mdani29.jcarlos19.com:8000/api/users/reading-list/${bookId}`, {
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      })
      setList(prev => prev.filter(book => book._id !== bookId))
      toast.success('Libro eliminado de tu lista')
    } catch (err) {
      console.error('Error al eliminar libro', err)
      toast.error('No se pudo quitar el libro')
    }
  }

  return (
    <section className="container" style={{ maxWidth: '1200px', margin: 'auto', paddingTop: '2rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem', textAlign: 'center' }}>
        📖 Mi lista de lectura
      </h1>

      {list.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No tienes libros guardados aún.</p>
      ) : (
        <div className="book-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.5rem' }}>
          {list.map(book => (
            <div key={book._id} className="book-card" style={{
              background: '#fff',
              borderRadius: '10px',
              padding: '1rem',
              boxShadow: '0 0 10px rgba(0,0,0,0.1)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}>
              <div className="book-cover" style={{ fontSize: '2rem', textAlign: 'center' }}>📘</div>
              <div className="book-info" style={{ textAlign: 'center' }}>
                <strong style={{ display: 'block', marginBottom: '0.25rem' }}>{book.title}</strong>
                <small>{book.author}</small><br />
                <small>{book.year} - {book.editorial}</small><br />
                <small>{book.format} - {book.language}</small>
              </div>
              <button
                className="btn"
                onClick={() => handleDelete(book._id)}
                style={{
                  marginTop: '1rem',
                  backgroundColor: '#e74c3c',
                  color: 'white',
                  border: 'none',
                  borderRadius: '5px',
                  padding: '0.5rem',
                  cursor: 'pointer'
                }}
              >
                ❌ Quitar de mi lista
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default ReadingList
