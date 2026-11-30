import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Ocultar por completo los indicadores de desarrollo de Next.js
  devIndicators: false,
  // Evitar que `next dev` genere archivos AGENTS.md automáticamente
  agentRules: false,
  outputFileTracingRoot: projectRoot,
};

export default nextConfig;
