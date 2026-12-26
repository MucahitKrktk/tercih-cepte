import type { NextConfig } from "next";
import path from "node:path";

/** Site alan adının kökünde değilse alt yol, örneğin GitHub Pages'te "/tercih-cepte" */
const basePath = process.env.BASE_PATH ?? "";

const config: NextConfig = {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  output: "export",
  trailingSlash: true,
  turbopack: { root: path.resolve(__dirname) },
};

export default config;
