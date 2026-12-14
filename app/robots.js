import { SITE_URL } from "./site";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/mitglieder-bereich"] },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
