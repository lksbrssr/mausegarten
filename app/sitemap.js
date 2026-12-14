import { SITE_URL } from "./site";

const PAGES = [
  "",
  "/konzept",
  "/organisation-kosten",
  "/anmeldung",
  "/kontakt",
  "/stellenangebote",
  "/impressum",
  "/datenschutz",
];

export default function sitemap() {
  return PAGES.map((path) => ({ url: `${SITE_URL}${path}` }));
}
