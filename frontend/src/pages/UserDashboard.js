import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getBooks } from '../features/books/bookSlice'
import { toast } from 'react-toastify'
import userService from '../features/user/userService' // 👈 importar servicio

const UserDashboard = () => {
  const dispatch = useDispatch()
  const { user } = useSelector(state => state.auth)
  const { books, isError, message } = useSelector(state => state.book)

  useEffect(() => {
    if (isError) toast.error(message)
    dispatch(getBooks())
  }, [dispatch, isError, message])

  const handleAddToList = async (bookId) => {
    try {
      await userService.addToReadingList(bookId, user.token)
      toast.success('Libro agregado a tu lista 📚')
    } catch (err) {
      console.error(err)
      toast.error('No se pudo agregar el libro')
    }
  }

  return (
    <section className='container'>
      <h1>Hola {user?.name}</h1>
      <p>Explora los libros disponibles en la biblioteca</p>

      {books.length === 0 ? (
        <p>No hay libros disponibles aún.</p>
      ) : (
        <ul>
          {books.map(book => (
            <li key={book._id} style={{ marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid #ddd' }}>
              <strong>{book.title}</strong> de {book.author}
              <br />
              <small>{book.editorial} - {book.year} - {book.format}</small>
              <br />
              <button className="btn" style={{ marginTop: '0.5rem' }} onClick={() => handleAddToList(book._id)}>
                📥 Agregar a mi lista
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default UserDashboard
