// app/layout.tsx

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <head>
        <title>Chat Data App</title>
      </head>
      <body>
        {/* Aquí puedes incluir una cabecera global, barra de navegación, etc. */}
        {children}
      </body>
    </html>
  )
}
