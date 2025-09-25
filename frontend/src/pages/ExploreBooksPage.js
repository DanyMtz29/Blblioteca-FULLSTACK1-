import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { getBooks } from '../features/books/bookSlice'
import axios from 'axios'
import { toast } from 'react-toastify'

const ExploreBooksPage = () => {
  const dispatch = useDispatch()
  const { books } = useSelector(state => state.book)
  const { user } = useSelector(state => state.auth) // 👈 necesario para token

  const [filters, setFilters] = useState({
    categories: [],
    author: '',
    year: '',
    format: '',
    language: '',
  })

  const [allCategories, setAllCategories] = useState([])
  const [filteredBooks, setFilteredBooks] = useState([])

  useEffect(() => {
    dispatch(getBooks())
    fetchCategories()
  }, [dispatch])

  useEffect(() => {
    applyFilters()
  }, [books, filters])

  const fetchCategories = async () => {
    try {
      const res = await axios.get('http://mdani29.jcarlos19.com:8000/api/categorys')
      setAllCategories(res.data)
    } catch (err) {
      toast.error('Error al cargar categorías')
    }
  }

  const applyFilters = () => {
    let result = [...books]

    if (filters.categories.length > 0) {
      result = result.filter(book =>
        Array.isArray(book.categories) &&
        book.categories.some(cat =>
          typeof cat === 'string'
            ? filters.categories.includes(cat)
            : filters.categories.includes(cat.name)
        )
      )
    }

    if (filters.author) {
      result = result.filter(book =>
        book.author.toLowerCase().includes(filters.author.toLowerCase())
      )
    }

    if (filters.year) {
      result = result.filter(book => String(book.year) === filters.year)
    }

    if (filters.format) {
      result = result.filter(book => book.format === filters.format)
    }

    if (filters.language) {
      result = result.filter(book => book.language.toLowerCase().includes(filters.language.toLowerCase()))
    }

    setFilteredBooks(result)
  }

  const updateFilter = (type, value) => {
    setFilters(prev => ({
      ...prev,
      [type]: value
    }))
  }

  const toggleCategory = (catName) => {
    setFilters(prev => ({
      ...prev,
      categories: prev.categories.includes(catName)
        ? prev.categories.filter(c => c !== catName)
        : [...prev.categories, catName]
    }))
  }

  const clearFilter = (type, value) => {
    if (type === 'categories') {
      setFilters(prev => ({
        ...prev,
        categories: prev.categories.filter(c => c !== value)
      }))
    } else {
      setFilters(prev => ({ ...prev, [type]: '' }))
    }
  }

  const handleAddToList = async (bookId) => {
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      }
      await axios.post(`http://mdani29.jcarlos19.com:8000/api/users/reading-list/${bookId}`, {}, config)
      toast.success('📘 ¡Libro agregado a tu lista!', {
        position: 'top-center',
        style: {
          background: '#3498db',
          color: '#fff',
          fontSize: '1.1rem',
          borderRadius: '10px',
          padding: '1rem'
        },
        icon: '✅'
      })
    } catch (err) {
      console.error(err)
      toast.error('No se pudo agregar el libro')
    }
  }

  return (
    <section className="explore-layout">
      <div className="filters-sidebar">
        <h2>Filtrar</h2>

        <div className="filter-group">
          <strong>Categorías</strong>
          {allCategories.map(cat => (
            <div key={cat._id}>
              <input
                type="checkbox"
                checked={filters.categories.includes(cat.name)}
                onChange={() => toggleCategory(cat.name)}
              />
              <label style={{ marginLeft: '0.5rem' }}>{cat.name}</label>
            </div>
          ))}
        </div>

        <div className="filter-group">
          <strong>Autor</strong>
          <input
            type="text"
            value={filters.author}
            onChange={e => updateFilter('author', e.target.value)}
            placeholder="Buscar autor"
          />
        </div>

        <div className="filter-group">
          <strong>Año</strong>
          <input
            type="number"
            value={filters.year}
            onChange={e => updateFilter('year', e.target.value)}
            placeholder="Ej. 2022"
          />
        </div>

        <div className="filter-group">
          <strong>Formato</strong>
          <select value={filters.format} onChange={e => updateFilter('format', e.target.value)}>
            <option value="">Todos</option>
            <option value="Físico">Físico</option>
            <option value="Digital">Digital</option>
          </select>
        </div>

        <div className="filter-group">
          <strong>Idioma</strong>
          <input
            type="text"
            value={filters.language}
            onChange={e => updateFilter('language', e.target.value)}
            placeholder="Español, Inglés..."
          />
        </div>
      </div>

      <div className="books-section">
        <div style={{ marginBottom: '1rem' }}>
          {Object.entries(filters).map(([key, val]) =>
            Array.isArray(val)
              ? val.map(v => (
                  <span
                    key={v}
                    onClick={() => clearFilter(key, v)}
                    className="breadcrumb-chip"
                  >
                    {v} ✕
                  </span>
                ))
              : val && (
                  <span
                    key={val}
                    onClick={() => clearFilter(key, val)}
                    className="breadcrumb-chip"
                  >
                    {val} ✕
                  </span>
                )
          )}
        </div>

        <div className="book-grid">
          {filteredBooks.map(book => (
            <div key={book._id} className="book-card">
              <div className="book-cover">📘</div>
              <div className="book-info">
                <strong>{book.title}</strong>
                <small>{book.author}</small>
                <small>{book.year} - {book.editorial}</small>
                <small>{book.format} - {book.language}</small>
                <small>
                  Categorías:{' '}
                  {Array.isArray(book.categories)
                    ? book.categories.map(c => typeof c === 'string' ? c : c.name).join(', ')
                    : 'N/A'}
                </small>
              </div>
              {user && (
                <button
                  className="btn-add"
                  onClick={() => handleAddToList(book._id)}
                  style={{
                    marginTop: '0.5rem',
                    backgroundColor: '#2ecc71',
                    color: 'white',
                    border: 'none',
                    borderRadius: '5px',
                    padding: '0.5rem'
                  }}
                >
                  📥 Agregar a mi lista
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ExploreBooksPage
