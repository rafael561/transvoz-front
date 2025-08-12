/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    turbo: {
      rules: {
        '*.mdx': ['mdx-loader'], // 🔄 usa glob, como o aviso pedia
      },
    },
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:8080/api/:path*', // 🔄 backend proxy
      },
    ];
  },
  images: {
    domains: ['localhost'], // ✅ permite carregar imagens do backend local
  },
  webpack: (config) => {
    // ❌ Desativa "canvas" como fallback (se estiver causando erro)
    config.resolve.alias['canvas'] = false;
    return config;
  },
};

module.exports = nextConfig;
