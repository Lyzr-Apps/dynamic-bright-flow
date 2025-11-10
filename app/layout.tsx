import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'POSH Chatbot',
  description: 'POSH Conversational Assistant - Your AI dialogue companion',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
