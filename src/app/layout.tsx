import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Period Tracker Flow - Simple & Private Period Tracking',
  description: 'Track your period, predict cycles, and gain fertility insights with our simple and private period tracking app.',
  keywords: 'period tracker, menstrual cycle, fertility, ovulation, women health, period calendar',
  authors: [{ name: 'Period Tracker Flow Team' }],
  viewport: 'width=device-width, initial-scale=1',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
} 