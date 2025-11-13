import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'How English Literature Helps in Daily Life',
  description: 'A presentation on the practical benefits of English literature',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
