import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // The old 3D sandbox page was replaced by the simulator on the home page.
    return [{ source: "/sandbox", destination: "/#savings", permanent: true }];
  },
};

export default nextConfig;
