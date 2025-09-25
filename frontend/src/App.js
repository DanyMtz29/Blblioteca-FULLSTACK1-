import './styles/main.css'
import { Routes, Route, Link } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import { ToastContainer, Slide } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import PrivateRoute from './components/PrivateRoute'
import Header from './components/Header'
import ExploreBooksPage from './pages/ExploreBooksPage'
import ReadingList from './pages/ReadingList'
import AdminConfig from './pages/AdminConfig'
import MainDashboard from './pages/MainDashboard'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Routes>
        <Route
          path="/"
          element={
            <div className="landing">
              <div className="overlay">
                <h1 className="landing-title">Bienvenido a la Biblioteca Virtual</h1>
                <div className="button-group">
                  <Link to="/login" className="landing-btn">Iniciar Sesión</Link>
                  <Link to="/register" className="landing-btn">Registrarse</Link>
                </div>
              </div>
            </div>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/admin/config"
          element={
            <PrivateRoute>
              <Header />
              <AdminConfig />
            </PrivateRoute>
          }
        />
        <Route path="/explorer" element={<><Header /><ExploreBooksPage /></>} />
        <Route path="/milibros" element={<><Header /><ReadingList /></>} />
        <Route
          path="/inicio"
          element={
            <PrivateRoute>
              <Header />
              <MainDashboard />
            </PrivateRoute>
          }
        />
      </Routes>
      <Footer/>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
        transition={Slide}
      />
    </>
  )
}

export default App
