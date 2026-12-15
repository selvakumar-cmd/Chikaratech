import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { AppShell } from "./App";
import {
  DEFAULT_OG_IMAGE,
  LOCAL_CENTERS,
  PAGE_SEO,
  SITE_NAME,
  SITE_URL,
  getBreadcrumbJsonLd,
  getCourseJsonLd,
  getFaqJsonLd,
} from "./data/seoData";
import { FAQS } from "./data/schoolData";

function getSchemasForRoute(routePath) {
  if (routePath === "/") {
    return [getCourseJsonLd(), getFaqJsonLd(FAQS)];
  }
  if (routePath === "/course") {
    return [
      getCourseJsonLd(),
      getBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "JLPT N5 Spoken Course", path: "/course" },
      ]),
    ];
  }
  if (routePath === "/contact") {
    return [
      getFaqJsonLd(FAQS),
      getBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Book Free Demo & Contact", path: "/contact" },
      ]),
    ];
  }
  if (routePath === "/why-japan") {
    return [
      getBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Why Japan", path: "/why-japan" },
      ]),
    ];
  }
  if (routePath === "/trainer") {
    return [
      getBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Trainer — Harishankar", path: "/trainer" },
      ]),
    ];
  }
  if (routePath === "/services") {
    return [
      getBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "IT & Bilingual Services", path: "/services" },
      ]),
    ];
  }

  const center = LOCAL_CENTERS.find((item) => item.route === routePath);
  if (center) {
    return [
      getCourseJsonLd(),
      getFaqJsonLd(center.localFaqs),
      getBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: center.headline, path: center.route },
      ]),
    ];
  }

  return [];
}

export function renderRoute(routePath) {
  const baseUrl = import.meta.env.BASE_URL || "/";
  const normalizedBase = baseUrl.endsWith("/")
    ? baseUrl.slice(0, -1)
    : baseUrl;
  const fullLocation =
    routePath === "/"
      ? `${normalizedBase || "/"}`
      : `${normalizedBase}${routePath}`;

  const appHtml = renderToString(
    <StaticRouter basename={baseUrl} location={fullLocation}>
      <AppShell />
    </StaticRouter>
  );

  const seo = PAGE_SEO[routePath] || PAGE_SEO["/"];
  const canonicalUrl =
    routePath === "/" ? `${SITE_URL}/` : `${SITE_URL}${routePath}`;

  return {
    appHtml,
    headMeta: {
      title: seo.title,
      description: seo.description,
      keywords: seo.keywords,
      canonicalUrl,
      ogTitle: seo.ogTitle || seo.title,
      ogDescription: seo.ogDescription || seo.description,
      ogImage: DEFAULT_OG_IMAGE,
      siteName: SITE_NAME,
      schemas: getSchemasForRoute(routePath),
    },
  };
}
