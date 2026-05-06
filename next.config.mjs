// const nextConfig = {
//   reactStrictMode: true,
//   swcMinify: true,
//   reactCompiler: true,

//   images: {
//     remotePatterns: [],
//   },
// };

// module.exports = nextConfig;

// const withNextra = {
//   theme: "nextra-theme-docs",
//   themeConfig: "./theme.config.tsx",
// };

// module.exports = {
//   reactStrictMode: true,
// };

// next.config.mjs
import nextra from "nextra";

const withNextra = nextra({});

export default withNextra({
  // your other Next.js config here
});
