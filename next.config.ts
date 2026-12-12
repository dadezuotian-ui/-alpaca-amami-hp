import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      {
        pathname: "/images/**",
        search: "",
      },
      {
        pathname: "/images/**",
        search: "?v=*",
      },
    ],
  },
  devIndicators: false,
  async redirects() {
    return [
      // www 付きで来た人は www 無しへ（Vercel をやめた後もこれで転送する）
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.alpaca-amami.com" }],
        destination: "https://alpaca-amami.com/:path*",
        permanent: true,
      },
      // 見本の泥染め工房は「あまいろ」から「くぐり」に改名した（2026-12-12・実在の名前と重なるため）。古いリンクは新しい方へ
      {
        source: "/samples/amairo",
        destination: "/samples/kuguri",
        permanent: true,
      },
      // 昔の名刺やリンクの /agent は、もう無い /smart ではなくトップへ（2026-12-12）
      {
        source: "/agent",
        destination: "/",
        permanent: true,
      },
    ];
  },
  // ページ（HTML）に付ける安全のためのヘッダー。画像などの静的ファイルは public/_headers 側
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
