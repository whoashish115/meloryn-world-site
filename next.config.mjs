/** Static export: `npm run build` writes a plain HTML site to ./out (host it anywhere). */
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
