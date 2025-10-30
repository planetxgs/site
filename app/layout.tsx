import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Planet X Global Solutions Pvt Ltd - HR & Business Solutions',
  description: 'Empowering businesses through comprehensive HR solutions, talent development, and strategic partnerships. Recruitment, training, HR consulting, and business development services.',
  keywords: 'HR solutions, recruitment, training, business consulting, talent acquisition, employee benefits, performance management, strategic partnerships',
  authors: [{ name: 'Planet X Global Solutions Pvt Ltd' }],
  creator: 'Planet X Global Solutions Pvt Ltd',
  publisher: 'Planet X Global Solutions Pvt Ltd',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://planetxgs.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Planet X Global Solutions Pvt Ltd - HR & Business Solutions',
    description: 'Empowering businesses through comprehensive HR solutions, talent development, and strategic partnerships.',
    url: 'https://planetxgs.com',
    siteName: 'Planet X Global Solutions',
    images: [
      {
        url: '/planetxgslogo.jpeg',
        width: 1200,
        height: 630,
        alt: 'Planet X Global Solutions Logo',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Planet X Global Solutions Pvt Ltd - HR & Business Solutions',
    description: 'Empowering businesses through comprehensive HR solutions, talent development, and strategic partnerships.',
    images: ['/planetxgslogo.jpeg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}

