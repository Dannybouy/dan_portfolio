/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  async redirects() {
    return [
      ["/contact", "/#contact"],
      ["/projects", "/works"],
      ["/articles/:path*", "/works"],
      ["/projects/home-of-korean-beauty", "/projects/hok"],
      ["/projects/payment-agent", "/projects/agentpay"],
    ].map(([source, destination]) => ({
      source,
      destination,
      permanent: false,
    }));
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
