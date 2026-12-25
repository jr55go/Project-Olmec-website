import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  serverExternalPackages: ["@electric-sql/pglite"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/capabilities", destination: "/intelligence", permanent: false },
      { source: "/builds/agent-swarm-systems", destination: "/builds", permanent: true },
      { source: "/builds/olmec-intelligence", destination: "/builds", permanent: true },
      { source: "/builds/frontier-architectures", destination: "/builds", permanent: true },
      { source: "/builds/applied-intelligence", destination: "/builds", permanent: true },
      { source: "/builds/coordination-runtime", destination: "/builds", permanent: true },
      { source: "/builds/specialized-model-studies", destination: "/builds", permanent: true },
      { source: "/builds/evaluation-harness", destination: "/builds", permanent: true },
      { source: "/research/coordination-under-incomplete-information", destination: "/research", permanent: true },
      { source: "/research/tool-use-in-bounded-environments", destination: "/research", permanent: true },
      { source: "/research/specialization-for-operational-tasks", destination: "/research", permanent: true },
      { source: "/research/evaluating-multi-agent-workflows", destination: "/research", permanent: true },
      { source: "/research/memory-for-long-horizon-work", destination: "/research", permanent: true },
    ];
  },
};

export default nextConfig;
