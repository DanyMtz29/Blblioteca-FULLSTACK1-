import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { register, reset } from '../features/auth/authSlice'

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    password2: ''
  })

  const { name, email, password, password2 } = formData
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const { user, isLoading, isError, isSuccess, message } = useSelector(state => state.auth)

  useEffect(() => {
    if (isError) toast.error(message)
    // if (isSuccess || user) {
    //   if (user.role === 'admin') navigate('/admin')
    //   else navigate('/user')
    // }
    
    if (user) {
      console.log("Hay usuario")
      navigate('/inicio')
    }

    dispatch(reset())
  }, [user, isError, isSuccess, message, navigate, dispatch])

  const onChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (password !== password2) {
      toast.error('Las contraseñas no coinciden')
    } else {
      dispatch(register({ name, email, password }))
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Crear cuenta</h1>
        <p>Completa el formulario para registrarte</p>
        <form onSubmit={onSubmit}>
          <input
            type="text"
            name="name"
            value={name}
            onChange={onChange}
            placeholder="Nombre completo"
            required
          />
          <input
            type="email"
            name="email"
            value={email}
            onChange={onChange}
            placeholder="Correo electrónico"
            required
          />
          <input
            type="password"
            name="password"
            value={password}
            onChange={onChange}
            placeholder="Contraseña"
            required
          />
          <input
            type="password"
            name="password2"
            value={password2}
            onChange={onChange}
            placeholder="Confirmar contraseña"
            required
          />
          <button type="submit">Registrarme</button>
        </form>
      </div>
    </div>
  )
}

export default Register
