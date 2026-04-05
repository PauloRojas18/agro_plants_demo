import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Agro Plants NOW',
  description: 'A maior distribuidora de insumos e serviços do agronegócio',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.6.0/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
      </head>
      <body>{children}</body>
    </html>
  )
}
