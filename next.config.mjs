/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Static HTML export, deployed to Netlify from the `out/` folder.
  output: "export",
  // next/image optimisation needs a server; the static export serves files as-is.
  images: {
    unoptimized: true,
  },
  outputFileTracingRoot: import.meta.dirname,
};

export default nextConfig;
