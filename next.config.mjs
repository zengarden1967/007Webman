/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: '007webman\\.vercel\\.app' }],
        destination: 'https://www.007webman.com/:path*',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
