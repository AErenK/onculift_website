import type { Metadata } from 'next'
import { Montserrat } from 'next/font/google'
import './globals.css'
import { siteData } from '@/config/siteData'
import Preloader from '@/components/Preloader'
import { Analytics } from '@vercel/analytics/next'

const montserrat = Montserrat({ subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  title: siteData.seo.title,
  description: siteData.seo.description,
  keywords: siteData.seo.keywords,
  openGraph: {
    title: siteData.seo.title,
    description: siteData.seo.description,
    url: siteData.seo.openGraph.url,
    siteName: siteData.company.name,
    images: siteData.seo.openGraph.images,
    locale: 'tr_TR',
    type: 'website',
  },
  alternates: {
    canonical: siteData.seo.openGraph.url,
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="tr" className="scroll-smooth">
      <body className={`${montserrat.className} bg-[#0a0a0a] text-[#e5e7eb] antialiased selection:bg-[#D4AF37]/30 selection:text-white`}>
        <Preloader />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
