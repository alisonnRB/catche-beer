/** @type {import('next').NextConfig} */
const nextConfig = {
  // Gera um servidor enxuto, usado pela imagem Docker.
  output: "standalone",
  poweredByHeader: false,
};

export default nextConfig;
