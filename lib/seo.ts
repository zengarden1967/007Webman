import type { Metadata } from "next"

export const SITE_URL = "https://www.007webman.com"
export const SITE_NAME = "007 Webman Web Development"

export function pageMetadata(path: string, title: string, description: string): Metadata {
  const url = `${SITE_URL}${path}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: SITE_NAME, url, title, description },
    twitter: { card: "summary", title, description },
  }
}
