import './globals.css'

export const metadata = {
  title: 'Nova - AI Voice Assistant',
  description: 'Your intelligent voice-powered AI assistant',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}