import emailjs from '@emailjs/browser'

// Las claves se leen del archivo .env (local) o de los secrets de GitHub (deploy).
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

/**
 * Envía el mensaje del formulario de contacto a tu correo usando EmailJS.
 * Los nombres (nombre, correo, mensaje) deben coincidir con las variables
 * {{nombre}}, {{correo}} y {{mensaje}} de tu plantilla en EmailJS.
 */
export async function enviarCorreo({ nombre, correo, mensaje }) {
  if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
    throw new Error('Faltan las variables VITE_EMAILJS_* en el archivo .env')
  }

  return emailjs.send(
    SERVICE_ID,
    TEMPLATE_ID,
    { nombre, correo, mensaje },
    { publicKey: PUBLIC_KEY },
  )
}
