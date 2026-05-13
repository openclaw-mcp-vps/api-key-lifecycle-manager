import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'API Key Lifecycle Manager — Automate API Key Rotation',
  description: 'Manage API key rotation schedules, test key validity before rotation, and update keys across multiple services automatically.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="50e8c085-72f9-427b-b8c6-1501c9c50d0b"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
