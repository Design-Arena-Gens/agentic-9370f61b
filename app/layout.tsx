import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Design Arena - Post Generator',
  description: 'AI-powered LinkedIn post creator for Design Arena',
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
