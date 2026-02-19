import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'YAMASENCE（ヤマセンス）',
  description: '山岳服装の意思決定支援ツール',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body className="antialiased">{children}</body>
    </html>
  )
}
