import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow the dev server to be reached from outside the sandbox container
  // via the public E2B host header.
  allowedDevOrigins: ["*.e2b.dev", "*.e2b.app"],
};

export default nextConfig;
