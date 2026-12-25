/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['three'],
  experimental: {
    // Cho phép import three examples nếu cần (GĐ 2/3)
  },
  webpack: (config) => {
    // Fix: không bundle 'canvas' trên môi trường server (three dùng cho client)
    config.externals = [...(config.externals || []), { canvas: 'canvas' }];
    return config;
  },
};

export default nextConfig;
