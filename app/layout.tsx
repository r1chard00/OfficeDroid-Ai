import type { Metadata } from 'next'
import { JetBrains_Mono } from 'next/font/google'
import './globals.css'

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
})

export const metadata: Metadata = {
  title: 'OfficeDroid AI - AI Employees for UK Trades',
  description: 'Get AI employees (QuoteBot, InvoiceBot, etc.) to handle your business tasks',
  keywords: ['AI', 'automation', 'trades', 'UK', 'invoicing', 'quotes'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${jetbrainsMono.variable} font-mono antialiased bg-dark-navy text-white`}>
        {children}
      </body>
    </html>
  )
}
