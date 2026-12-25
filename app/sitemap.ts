import type { MetadataRoute } from "next"

const site = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "007webman.com"}`

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/projects"].map((path) => ({ url: site + path }))
}
