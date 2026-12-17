import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js 16.5 writes an AGENTS.md on every `next dev`; this project keeps its notes in CLAUDE.md.
  agentRules: false,
  devIndicators: false,
  experimental: {
    agentUpgrade: false,
  },
};

export default nextConfig;
