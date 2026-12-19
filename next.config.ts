import type { NextConfig } from "next";
import { projetos } from "./src/app/utils/projectsData";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
  // Links antigos usavam ids numéricos (/projectDetails/1); agora a URL usa slug
  async redirects() {
    return projetos
      .filter((p) => p.legacyId)
      .map((p) => ({
        source: `/projectDetails/${p.legacyId}`,
        destination: `/projectDetails/${p.id}`,
        permanent: true,
      }));
  },
};

export default nextConfig;
