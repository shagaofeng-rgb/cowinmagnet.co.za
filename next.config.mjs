import legacyProductRedirects from "./data/seo/legacy-product-redirects.json" with { type: "json" };

const productRouteLocales = ["af-za", "xh-za", "zu-za", "st-za", "tn-za"];
const nextRedirects = legacyProductRedirects.map(({ source, destination, permanent }) => ({ source, destination, permanent }));
const localeProductRedirects = productRouteLocales.flatMap((locale) =>
  nextRedirects.map((redirect) => ({
    ...redirect,
    source: redirect.source.replace("/en-za/", `/${locale}/`),
    destination: redirect.destination.replace("/en-za/", `/${locale}/`)
  }))
);

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: false,
  skipTrailingSlashRedirect: true,
  skipProxyUrlNormalize: true,
  poweredByHeader: false,
  // The admin shell is served through the dynamic route and reads these files at runtime.
  // Include them explicitly so Vercel's output tracing ships the CSS and application script.
  outputFileTracingIncludes: {
    "/*": ["./admin/**/*"],
    "/assets/*": ["./assets/za-inner-*.{css,js,svg}", "./assets/images/news/round-lifting-magnet-scrap-yard-load-trial.webp", "./assets/images/news/drawer-magnet-maize-samp-meal-changeover.webp", "./assets/images/news/overband-magnet-scrap-grade-trial.webp", "./assets/images/news/magnetic-grid-rice-mill-paddy-cleaning.webp", "./assets/images/news/lithium-concentrate-iron-removal-test.webp", "./assets/images/news/suspended-magnet-local-support-supply.webp", "./assets/images/news/trial-assembly-suspended-magnet-removal-path.webp", "./assets/images/news/tailings-sample-depth-magnetic-separator-test.webp", "./assets/images/news/crusher-magnet-reject-bin-access.webp", "./assets/images/news/mine-reserve-conveyor-metal-detector-records.webp", "./assets/images/news/magnetic-separation-which-stream-has-value.webp", "./assets/images/news/iron-ore-drum-trial-dry-tonnes.webp", "./assets/images/news/stockpile-blend-high-gradient-separator.webp", "./assets/images/news/drum-magnet-plant-expansion-feed.webp", "./assets/images/news/coal-conveyor-metal-detector-event-log.webp", "./assets/images/news/iron-ore-conveyor-peak-load.webp"]
  },
  async redirects() {
    return [
      ...nextRedirects,
      ...localeProductRedirects,
      {
        source: "/",
        has: [{ type: "host", value: "www.cowinmagnet.co.za" }],
        destination: "https://cowinmagnet.co.za/en-za/",
        permanent: true
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.cowinmagnet.co.za" }],
        destination: "https://cowinmagnet.co.za/:path*/",
        permanent: true
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" }
        ]
      },
      {
        source: "/admin/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]
      },
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }]
      },
      {
        source: "/assets/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }]
      }
    ];
  }
};

export default nextConfig;
