
export default function Footer({ nombre }) {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <p>
          Hecho con curiosidad <span>&</span> React.
        </p>
        <p>© 2026 · {nombre}</p>
        <a href="#inicio">
          Volver arriba <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  )
}
