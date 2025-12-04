import './globals.css'

export const metadata = {
  title: 'SFCU Tax Consulting',
  description: 'Accurate. Secure. On time. Tax services for individuals and businesses.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
