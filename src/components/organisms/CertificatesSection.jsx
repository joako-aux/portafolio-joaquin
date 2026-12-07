import Heading from '../atoms/Heading.jsx'
import CertificateCard from '../molecules/CertificateCard.jsx'

export default function CertificatesSection({ certificados = [] }) {
  if (certificados.length === 0) return null

  return (
    <section id="certificados" className="section-space certificates-section">
      <div className="container">
        <div className="section-top">
          <Heading number="03" eyebrow="APRENDIZAJE CONTINUO">
            Mis
            <br />
            <span>certificados.</span>
          </Heading>
          <p>Lo que estudio, validado.</p>
        </div>
        <div className="certificates-grid">
          {certificados.map((certificado) => (
            <CertificateCard key={certificado.id} certificado={certificado} />
          ))}
        </div>
      </div>
    </section>
  )
}
