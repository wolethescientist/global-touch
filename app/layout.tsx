import type { Metadata } from 'next'
import { Quicksand } from 'next/font/google'
import './globals.css'

const quicksand = Quicksand({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-quicksand',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'GlobalTouch Estates & Properties Ltd — Premium Real Estate in Benin City',
  description: 'Find verified properties across Benin City and Nigeria. Apartments, duplexes, houses and commercial properties. GlobalTouch Estates & Properties Ltd.',
  openGraph: {
    title: 'GlobalTouch Estates & Properties Ltd',
    description: 'Premium real estate listings across Benin City and Nigeria.',
    images: ['/global-logo.jpeg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={quicksand.variable}>
      <body className="font-sans antialiased bg-[#F8FAFC] text-[#1E293B]">
        {children}
      </body>
    </html>
  )
}
