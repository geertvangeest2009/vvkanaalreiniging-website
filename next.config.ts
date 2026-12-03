import type { NextConfig } from "next";

// Statische export: `npm run build` maakt de map `out/` met kant-en-klare HTML, CSS en JS.
const config: NextConfig = { output: "export", images: { unoptimized: true } };
export default config;
