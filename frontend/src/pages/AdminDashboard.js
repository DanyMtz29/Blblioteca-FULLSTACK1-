import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { createBook, getBooks, deleteBook, resetBook } from '../features/books/bookSlice'
import { toast } from 'react-toastify'
import axios from 'axios'
import Select from 'react-select'

const AdminDashboard = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { user } = useSelector(state => state.auth)
  const { books, isError, message } = useSelector(state => state.book)

  const [availablecategory, setAvailablecategory] = useState([])

  const [formData, setFormData] = useState({
    title: '',
    author: '',
    editorial: '',
    year: '',
    language: '',
    format: '',
    tags: '',
    category: [],
    featured: false
  })

  // Proteccion
  useEffect(() => {
    if (!user) {
      navigate('/login')
    } else if (user.role !== 'admin') {
      navigate('/')
    }
  }, [user, navigate])

  // Obtener libros
  useEffect(() => {
    dispatch(getBooks())
    return () => dispatch(resetBook())
  }, [dispatch])

  // Mostrar errores
  useEffect(() => {
    if (isError) toast.error(message)
  }, [isError, message])

  // Obtener categorías
  useEffect(() => {
    const fetchcategory = async () => {
      try {
        const res = await axios.get('http://mdani29.jcarlos19.com:8000/api/categorys')
        setAvailablecategory(
          res.data.map(cat => ({
            value: cat._id,
            label: cat.name
          }))
        )
      } catch (err) {
        console.error('Error al cargar categorías', err)
      }
    }
    fetchcategory()
  }, [])

  const onChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const onCategoryChange = (selectedOptions) => {
    setFormData(prev => ({
      ...prev,
      category: selectedOptions.map(option => option.label)
    }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const { tags, ...rest } = formData
    const bookData = {
      ...rest,
      year: Number(formData.year),
      tags: tags.split(',').map(tag => tag.trim()),
      category: formData.category,
      featured: formData.featured
    }

    dispatch(createBook(bookData))
    setFormData({
      title: '',
      author: '',
      editorial: '',
      year: '',
      language: '',
      format: '',
      tags: '',
      category: [],
      featured: false
    })
  }

  const onDelete = (id) => {
    dispatch(deleteBook(id))
  }

  return (
    <section className="container">
      <h1>Panel de Admin</h1>
      <p>Bienvenido, {user?.name}. Crea libros para tu biblioteca.</p>

      <form onSubmit={onSubmit} className="form" style={{ marginBottom: '2rem' }}>
        {['title', 'author', 'editorial', 'year', 'language', 'format', 'tags'].map((field) => (
          <div className="form-group" key={field}>
            <input
              type={field === 'year' ? 'number' : 'text'}
              name={field}
              placeholder={`Ingresar ${field}`}
              value={formData[field]}
              onChange={onChange}
              required={['title', 'author', 'editorial', 'year'].includes(field)}
            />
          </div>
        ))}

        <div className="form-group">
          <label>Categorías</label>
          <Select
            isMulti
            name="category"
            options={availablecategory}
            className="basic-multi-select"
            classNamePrefix="select"
            value={availablecategory.filter(opt => formData.category.includes(opt.label))}
            onChange={onCategoryChange}
          />
        </div>

        <div className="featured-checkbox-group">
          <input
            type="checkbox"
            id="featured"
            name="featured"
            checked={!!formData.featured}
            onChange={(e) =>
              setFormData(prev => ({
                ...prev,
                featured: e.target.checked
              }))
            }
          />
          <label htmlFor="featured">Marcar como libro destacado</label>
        </div>

        <div className="form-group">
          <button className="btn" type="submit">Agregar libro</button>
        </div>
      </form>

      <h2>Libros registrados</h2>
      {books.length === 0 ? (
        <p>No hay libros aún.</p>
      ) : (
        <ul>
          {books.map(book => (
            <li key={book._id} style={{ marginBottom: '1rem', paddingBottom: '0.5rem', borderBottom: '1px solid #ddd' }}>
              <strong>{book.title}</strong> de {book.author} ({book.year})
              {book.featured && <span style={{ color: '#f39c12', marginLeft: '0.5rem' }}>⭐</span>}
              <br />
              <small>{book.editorial} - {book.format}</small>
              <br />
              <button className="btn" style={{ marginTop: '0.5rem' }} onClick={() => onDelete(book._id)}>
                Eliminar
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default AdminDashboard
