import { useEffect } from "react";
import {
  DEFAULT_OG_IMAGE,
  PAGE_SEO,
  SITE_NAME,
  SITE_URL,
} from "../data/seoData";

function setMetaTag(attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(url) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", url);
}

export default function SeoHead({ path = "/", jsonLd = [] }) {
  const seo = PAGE_SEO[path] || PAGE_SEO["/"];
  const canonicalUrl = path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
  const serializedSchemas = JSON.stringify(jsonLd);

  useEffect(() => {
    document.title = seo.title;

    setCanonical(canonicalUrl);
    setMetaTag("name", "description", seo.description);
    setMetaTag("name", "keywords", seo.keywords);

    setMetaTag("property", "og:type", "website");
    setMetaTag("property", "og:site_name", SITE_NAME);
    setMetaTag("property", "og:url", canonicalUrl);
    setMetaTag("property", "og:title", seo.ogTitle || seo.title);
    setMetaTag(
      "property",
      "og:description",
      seo.ogDescription || seo.description
    );
    setMetaTag("property", "og:image", DEFAULT_OG_IMAGE);
    setMetaTag(
      "property",
      "og:image:alt",
      "Chikara Online Japanese School — Japanese Language School in Medavakkam, Guindy & Pallikaranai, Chennai"
    );

    setMetaTag("name", "twitter:card", "summary_large_image");
    setMetaTag("name", "twitter:title", seo.ogTitle || seo.title);
    setMetaTag(
      "name",
      "twitter:description",
      seo.ogDescription || seo.description
    );
    setMetaTag("name", "twitter:image", DEFAULT_OG_IMAGE);

    const existingRouteScripts = document.head.querySelectorAll(
      'script[data-route-seo="true"]'
    );
    existingRouteScripts.forEach((node) => node.remove());

    const schemas = JSON.parse(serializedSchemas);
    const createdNodes = schemas.map((schema) => {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-route-seo", "true");
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
      return script;
    });

    return () => {
      createdNodes.forEach((node) => node.remove());
    };
  }, [
    canonicalUrl,
    seo.description,
    seo.keywords,
    seo.ogDescription,
    seo.ogTitle,
    seo.title,
    serializedSchemas,
  ]);

  return null;
}
