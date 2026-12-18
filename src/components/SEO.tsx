import { useEffect } from "react";

const SITE_URL = "https://www.dotdesigntech.in";

interface SEOProps {
  title: string;
  description: string;
  path: string;
  noIndex?: boolean;
}

const setMetaContent = (
  attribute: "name" | "property",
  key: string,
  content: string
) => {
  let meta = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );

  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(attribute, key);
    document.head.appendChild(meta);
  }

  meta.content = content;
};

const SEO = ({ title, description, path, noIndex = false }: SEOProps) => {
  useEffect(() => {
    const url = new URL(path, SITE_URL).toString();

    document.title = title;
    setMetaContent("name", "description", description);
    setMetaContent("name", "robots", noIndex ? "noindex, follow" : "index, follow");
    setMetaContent("property", "og:title", title);
    setMetaContent("property", "og:description", description);
    setMetaContent("property", "og:url", url);
    setMetaContent("name", "twitter:title", title);
    setMetaContent("name", "twitter:description", description);

    let canonical = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }

    canonical.href = url;
  }, [description, noIndex, path, title]);

  return null;
};

export default SEO;
