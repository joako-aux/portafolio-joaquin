import { useState } from 'react'
import Image from '../atoms/Image.jsx'
import Link from '../atoms/Link.jsx'

const formatoFecha = new Intl.DateTimeFormat('es-CL', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

export default function CertificateCard({ certificado }) {
  const [copiado, setCopiado] = useState(false)
  const archivo = `${import.meta.env.BASE_URL}${certificado.archivo.replace(/^\//, '')}`
  const fechaTexto = formatoFecha.format(new Date(certificado.fecha))
  const fecha = fechaTexto.charAt(0).toUpperCase() + fechaTexto.slice(1)

  const copiarCodigo = async () => {
    try {
      await navigator.clipboard.writeText(certificado.codigo)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 1800)
    } catch {
      setCopiado(false)
    }
  }

  return (
    <article className="certificate-card">
      <a
        className="certificate-preview"
        href={archivo}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Abrir certificado ${certificado.titulo}`}
      >
        <div className="certificate-paper">
          <Image src={certificado.imagen} alt={`Certificado ${certificado.titulo}`} />
        </div>
        <span className="certificate-zoom" aria-hidden="true">
          VER ↗
        </span>
      </a>

      <div className="certificate-body">
        <div className="certificate-top">
          <span className="certificate-issuer">{certificado.institucion}</span>
          <span className="certificate-status">
            <span className="certificate-dot" aria-hidden="true" />
            Aprobado
          </span>
        </div>

        <p className="certificate-type">{certificado.tipo}</p>
        <h3 className="certificate-title">{certificado.titulo}</h3>

        <ul className="certificate-meta">
          <li>
            <span>Duración</span>
            {certificado.horas} horas
          </li>
          <li>
            <span>Emitido</span>
            {fecha}
          </li>
        </ul>

        {certificado.descripcion && (
          <p className="certificate-text">{certificado.descripcion}</p>
        )}

        {certificado.habilidades?.length > 0 && (
          <ul className="tech-list" aria-label={`Habilidades de ${certificado.titulo}`}>
            {certificado.habilidades.map((habilidad) => (
              <li key={habilidad}>{habilidad}</li>
            ))}
          </ul>
        )}

        <div className="certificate-footer">
          {certificado.codigo && (
            <button
              type="button"
              className="certificate-code"
              onClick={copiarCodigo}
              title="Copiar código de verificación"
            >
              <span className="certificate-code-label">ID</span>
              <code>{certificado.codigo}</code>
              <span className="certificate-code-action" aria-live="polite">
                {copiado ? '✓ copiado' : 'copiar'}
              </span>
            </button>
          )}
          <Link href={archivo} external className="project-link">
            Ver certificado <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
