import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, it, expect, vi } from 'vitest'
import { mockUserFixture } from './test/fixtures/userMock'
import { contactMock } from './test/fixtures/contactMock'
import App from './App'

// Simula el envío para que los tests no manden correos reales
vi.mock('./services/correo.js', () => ({
  enviarCorreo: vi.fn(() => Promise.resolve({ status: 200 })),
}))

afterEach(cleanup)

describe('Pruebas unitarias y en Navegador real (Browser Mode)', () => {
  // 1. Tu prueba unitaria del fixture del usuario
  it('Debería renderizar las propiedades del fixture correctamente', () => {
    expect(mockUserFixture.nombre).toBe('Usuario Test')
    expect(mockUserFixture.rol).toBe('Desarrollador')
    expect(mockUserFixture.skills).toContain('Vitest')
  })

  // 2. Tu prueba interactiva en el navegador real con el formulario
  it('Debería interactuar con el formulario de contacto en Chromium', async () => {
    render(<App />)
    
    const heading = await screen.findByRole('heading', { level: 1 })
    expect(heading).toBeInTheDocument()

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

    const mensajeExito = await screen.findByText(
      new RegExp(`Gracias, ${contactMock.nombre}\\. Tu mensaje fue enviado`, 'i')
    )
    expect(mensajeExito).toBeInTheDocument()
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
})
