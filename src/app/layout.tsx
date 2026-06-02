import type { Metadata } from "next"
import { Geist } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Brisaboutick — Moda Urbana",
  description: "Ropa urbana con carácter. Polos, poleras, shorts, camisas y pantalones seleccionados con criterio.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={geistSans.variable}>
      <body>{children}</body>
    </html>
  )
}
