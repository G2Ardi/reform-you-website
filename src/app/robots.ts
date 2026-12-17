import type { MetadataRoute } from "next";
import { basisUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  const basis = basisUrl();
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/api/", "/app/", "/*/konto/", "/*/kasse/"],
      },
    ],
    sitemap: `${basis}/sitemap.xml`,
    host: basis,
  };
}
