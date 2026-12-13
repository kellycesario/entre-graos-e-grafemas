/** @type {import('next').NextConfig} */

import { fileURLToPath } from 'url'
import path from 'path'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// O idioma é resolvido por src/middleware.ts (prefixo /en), não pelo i18n do Pages Router.
const nextConfig = {
  sassOptions: {
    includePaths: [path.join(__dirname, '.src/styles')],
    prependData: `@import "./src/styles/index.scss";`,
    // Silencia avisos de @import/map-get até migrar para @use/map.get
    silenceDeprecations: ['import', 'global-builtin'],
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.ctfassets.net',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'assets.ctfassets.net',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'videos.ctfassets.net',
        port: '',
        pathname: '/**',
      },
    ],
  },
}

export default nextConfig
