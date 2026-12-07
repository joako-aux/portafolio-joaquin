import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect, vi } from 'vitest'
import { mockUserFixture } from './test/fixtures/userMock'
import { contactMock } from './test/fixtures/contactMock'
import App from './App'
import ContactForm from './components/organisms/ContactForm'

// Simula el envío para que los tests no manden correos reales
vi.mock('./services/correo.js', () => ({
  enviarCorreo: vi.fn(() => Promise.resolve({ status: 200 })),
}))

describe('Pruebas unitarias y de formulario en App.test.jsx', () => {
  it('Debería renderizar las propiedades del fixture correctamente', () => {
    expect(mockUserFixture.nombre).toBe('Usuario Test')
    expect(mockUserFixture.rol).toBe('Desarrollador')
    expect(mockUserFixture.skills).toContain('Vitest')
  })

  it('Debería rellenar el formulario de contacto usando el fixture y mostrar el mensaje de éxito', async () => {
    render(<ContactForm />)

  
    const inputNombre = screen.getByPlaceholderText(/¿cómo te llamas?/i)
    const inputCorreo = screen.getByPlaceholderText(/nombre@ejemplo.cl/i)
    const inputMensaje = screen.getByPlaceholderText(/cuéntame sobre tu idea/i)
    const botonEnviar = screen.getByRole('button', { name: /enviar mensaje/i })

    
    await userEvent.type(inputNombre, contactMock.nombre)
    await userEvent.type(inputCorreo, contactMock.correo)
    await userEvent.type(inputMensaje, contactMock.mensaje)

    
    expect(inputNombre).toHaveValue(contactMock.nombre)
    expect(inputCorreo).toHaveValue(contactMock.correo)
    expect(inputMensaje).toHaveValue(contactMock.mensaje)

   
    await userEvent.click(botonEnviar)

    //Verificamos que aparezca el mensaje de éxito generado por tu lógica interna
    const mensajeExito = await screen.findByText(
      new RegExp(`Gracias, ${contactMock.nombre}\\. Tu mensaje fue enviado`, 'i')
    )
    expect(mensajeExito).toBeInTheDocument()
  })

  it('Debería rechazar un correo electrónico inválido', async () => {
    render(<ContactForm />)

    await userEvent.type(screen.getByPlaceholderText(/¿cómo te llamas?/i), contactMock.nombre)
    await userEvent.type(screen.getByPlaceholderText(/nombre@ejemplo.cl/i), 'correo-invalido')
    await userEvent.type(screen.getByPlaceholderText(/cuéntame sobre tu idea/i), contactMock.mensaje)
    await userEvent.click(screen.getByRole('button', { name: /enviar mensaje/i }))

    expect(screen.getByRole('alert')).toHaveTextContent(/correo electrónico válido/i)
    expect(screen.queryByRole('status')).not.toBeInTheDocument()
  })

  it('Debería mostrar el portafolio de Joaquín Pérez', async () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1 }).textContent).toContain('Joaquín Pérez')
    expect(screen.queryByRole('group', { name: /elegir perfil/i })).not.toBeInTheDocument()
  })

  it('Debería filtrar los proyectos por categoría', async () => {
    render(<App />)

    await userEvent.click(screen.getByRole('button', { name: 'Móvil' }))

    expect(screen.getByText('TacTech')).toBeInTheDocument()
    expect(screen.queryByText('TechGaming')).not.toBeInTheDocument()
    expect(screen.getByText(/^1 proyecto$/)).toBeInTheDocument()
  })

  it('Debería mostrar el certificado de IA Generativa', () => {
    render(<App />)

    const seccion = document.querySelector('#certificados')
    expect(seccion).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Usando la IA Generativa' })).toBeInTheDocument()
    expect(screen.getByText('3E9C-EF0B-F841')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /ver certificado/i })).toHaveAttribute(
      'href',
      expect.stringContaining('ia-generativa-duoc.pdf')
    )
  })
})
