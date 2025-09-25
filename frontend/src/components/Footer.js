const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-brand">
          <span role="img" aria-label="book">📚</span> Biblioteca Virtual
        </div>

        <div className="footer-links">
          <a href="/explorer">Explorar</a>
          <a href="/milibros">Mi lista</a>
          <a href="/">Inicio</a>
        </div>

        <div className="footer-social">
          <a href="#" title="GitHub">🐙</a>
          <a href="#" title="Twitter">🐦</a>
          <a href="#" title="Instagram">📸</a>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Navetix • Todos los derechos reservados
      </div>
    </footer>
  )
}

export default Footer
