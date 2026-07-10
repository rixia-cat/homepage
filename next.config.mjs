/** @type {import("next").NextConfig} */
const nextConfig = {
  images: {
    qualities: [75, 85],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.ctfassets.net",
        port: "",
        pathname: "/**",
      },
    ],
  },
  // turbopack使用時のworkaround (https://github.com/vercel/next.js/issues/64525)
  transpilePackages: ["next-mdx-remote"],
};

export default nextConfig;
