import { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { createBook, getBooks, deleteBook, updateBook, resetBook } from '../features/books/bookSlice'
import { toast } from 'react-toastify'
import Select from 'react-select'
import axios from 'axios'

const AdminConfig = () => {
  const dispatch = useDispatch()
  const { books, isError, message } = useSelector(state => state.book)
  const { user } = useSelector(state => state.auth)

  const [availablecategory, setAvailablecategory] = useState([])
  const [editingBookId, setEditingBookId] = useState(null)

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

  useEffect(() => {
    dispatch(getBooks())
    return () => dispatch(resetBook())
  }, [dispatch])

  useEffect(() => {
    if (isError) toast.error(message)
  }, [isError, message])

  useEffect(() => {
    const fetchcategory = async () => {
      try {
        const res = await axios.get('http://mdani29.jcarlos19.com:8000/api/categorys')
        setAvailablecategory(res.data.map(cat => ({ value: cat._id, label: cat.name })))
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

    if (editingBookId) {
      dispatch(updateBook({ id: editingBookId, bookData }))
      toast.success('Libro actualizado')
    } else {
      dispatch(createBook(bookData))
      toast.success('Libro creado')
    }

    resetForm()
  }

  const resetForm = () => {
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
    setEditingBookId(null)
  }

  const onDelete = (id) => {
    dispatch(deleteBook(id))
  }

  const onEdit = (book) => {
    setEditingBookId(book._id)
    setFormData({
      title: book.title,
      author: book.author,
      editorial: book.editorial,
      year: book.year,
      language: book.language,
      format: book.format,
      tags: book.tags.join(', '),
      category: book.categories.map(cat => typeof cat === 'string' ? cat : cat.name),
      featured: book.featured
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section className="container" style={{ maxWidth: '1200px', margin: 'auto', paddingTop: '2rem' }}>
      <h1 style={{ fontSize: '2rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '0.5rem' }}>⚙️ Configuración del Admin</h1>
      <p style={{ textAlign: 'center', marginBottom: '2rem' }}>
        {editingBookId ? 'Editando libro existente' : 'Desde aquí puedes registrar o eliminar libros.'}
      </p>

      <form onSubmit={onSubmit} className="form" style={{ background: '#f7f7f7', borderRadius: '10px', padding: '2rem', marginBottom: '3rem', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
        <div className="form-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem' }}>
          {['title', 'author', 'editorial', 'year', 'language', 'format', 'tags'].map((field) => (
            <input
              key={field}
              type={field === 'year' ? 'number' : 'text'}
              name={field}
              placeholder={`Ingresar ${field}`}
              value={formData[field]}
              onChange={onChange}
              required={['title', 'author', 'editorial', 'year'].includes(field)}
              style={{ padding: '0.5rem', borderRadius: '5px', border: '1px solid #ccc' }}
            />
          ))}
        </div>

        <div style={{ marginTop: '1.5rem' }}>
          <label style={{ fontWeight: 'bold' }}>Categorías</label>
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

        <div style={{ marginTop: '1rem' }}>
          <label>
            <input
              type="checkbox"
              id="featured"
              name="featured"
              checked={!!formData.featured}
              onChange={(e) => setFormData(prev => ({ ...prev, featured: e.target.checked }))}
              style={{ marginRight: '0.5rem' }}
            />
            Marcar como libro destacado ⭐
          </label>
        </div>

        <div style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
          <button className="btn" type="submit" style={{ padding: '0.7rem 1.5rem', backgroundColor: '#3498db', color: '#fff', border: 'none', borderRadius: '5px' }}>
            {editingBookId ? 'Guardar cambios' : 'Agregar libro'}
          </button>
          {editingBookId && (
            <button type="button" onClick={resetForm} className="btn" style={{ backgroundColor: '#bdc3c7', color: '#333' }}>
              Cancelar edición
            </button>
          )}
        </div>
      </form>

      <h2 style={{ fontWeight: 'bold', marginBottom: '1rem' }}>📚 Libros registrados</h2>
      {books.length === 0 ? (
        <p>No hay libros aún.</p>
      ) : (
        <div className="book-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.5rem' }}>
          {books.map(book => (
            <div key={book._id} style={{
              backgroundColor: '#fff',
              borderRadius: '10px',
              padding: '1rem',
              boxShadow: '0 0 8px rgba(0,0,0,0.1)'
            }}>
              <div style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>{book.title}</div>
              <div>{book.author}</div>
              <div style={{ fontSize: '0.9rem', color: '#666' }}>
                {book.editorial} - {book.year} - {book.format}
              </div>
              {book.featured && <div style={{ color: '#f1c40f' }}>⭐ Libro destacado</div>}
              <div style={{ marginTop: '0.7rem', display: 'flex', gap: '0.5rem' }}>
                <button onClick={() => onEdit(book)} style={{ backgroundColor: '#2ecc71', color: 'white', border: 'none', borderRadius: '5px', padding: '0.3rem 0.6rem' }}>
                  Editar
                </button>
                <button onClick={() => onDelete(book._id)} style={{ backgroundColor: '#e74c3c', color: 'white', border: 'none', borderRadius: '5px', padding: '0.3rem 0.6rem' }}>
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

export default AdminConfig
