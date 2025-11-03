import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Consulta RUC - Perú',
  description: 'Consulta de RUC y Razón Social en Perú',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body style={{ margin: 0, padding: 0, fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
        {children}
      </body>
    </html>
  )
}
