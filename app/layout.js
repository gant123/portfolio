import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'Robert Gant | Full-Stack Developer',
  description: 'Software Developer with 6+ years building scalable applications, enterprise systems, and cloud-based solutions.',
  keywords: 'Robert Gant, Software Developer, Full-Stack Developer, React, Laravel, PHP, Next.js',
  authors: [{ name: 'Robert Gant' }],
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Robert Gant | Full-Stack Developer',
    description: 'Software Developer specializing in Laravel/PHP, React, and full-stack development',
    type: 'website',
    images: ['/logo-512.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Robert Gant | Full-Stack Developer',
    description: 'Software Developer specializing in Laravel/PHP, React, and full-stack development',
    images: ['/logo-512.png'],
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
