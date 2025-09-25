import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout, reset } from '../features/auth/authSlice'

const Header = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const { user } = useSelector(state => state.auth)

  const onLogout = () => {
    dispatch(logout())
    dispatch(reset())
    navigate('/login') 
  }

  return (
    <header className="header">
      <div className="logo">
        <Link to="/inicio">📚 Biblioteca</Link>
      </div>
      <ul>
        {user ? (
          <>
            {/* Panel principal según el rol */}
            <li>
              <Link to='/inicio'>
                🧭 Panel
              </Link>
            </li>

            {/* Solo visible para usuarios normales */}
            {
              <li>
                <Link to="/milibros">📖 Mi lista</Link>
              </li>
            }

            {/* Cerrar sesión */}
            <li>
              <button className="btn" onClick={onLogout}>
                🚪 Cerrar sesión
              </button>
            </li>
          </>
        ) : (
          <>
            <li><Link to="/login">Iniciar sesión</Link></li>
            <li><Link to="/register">Registrarse</Link></li>
          </>
        )}
      </ul>
    </header>
  )
}

export default Header
