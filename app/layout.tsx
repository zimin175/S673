import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'S673 NatHack C3 - Event Portal',
  description: 'View teams and participants for S673 NatHack C3 event',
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
