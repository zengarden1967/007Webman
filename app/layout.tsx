import type { Metadata } from "next"
import type { ReactNode } from "react"
import { Barlow, Barlow_Condensed } from "next/font/google"
import { Header, Footer } from "@/components/site"
import { SITE_NAME, SITE_URL } from "@/lib/seo"
import "./globals.css"
import "./site.css"

const body = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--body" })
const head = Barlow_Condensed({ subsets: ["latin"], weight: ["700"], variable: "--head" })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_NAME,
  description: "Custom websites for small businesses that turn visitors into clients.",
  robots: { index: true, follow: true },
  openGraph: { type: "website", siteName: SITE_NAME },
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${head.variable}`}>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
