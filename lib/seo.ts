import type { Metadata } from "next";
import { profile } from "@/data/profile";

// The confirmed production origin is also used for local builds and deploy previews.
export const siteUrl = new URL(
  process.env.SITE_URL || "https://yuvraj-site.netlify.app",
).origin;
export const siteName = profile.name;
export const homeTitle = `${profile.name} | ${profile.role} Portfolio`;
export const siteDescription =
  "Yuvraj Singh is an AI Engineer at Tranzita Systems and software developer in Lucknow, pursuing B.Tech CSE at BBDNIIT and building agentic AI and backend systems.";
export const defaultSocialImage = {
  url: "/images/og-image.png",
  width: 1200,
  height: 630,
  alt: "Yuvraj Singh's AI engineering and software development portfolio",
};

export const pages = {
  "/": { title: homeTitle, description: siteDescription },
  "/projects": {
    title: "AI, Backend & Full-Stack Projects",
    description: "Explore Yuvraj Singh's software projects, from Voxera's agentic AI and RAG voice agents to SiteForge, AlertX and FoodEase's cloud backend.",
  },
  "/skills": {
    title: "AI Engineering & Backend Developer Skills",
    description: "Explore Yuvraj Singh's technical skills in agentic AI, RAG, Python, FastAPI, LangChain, LangGraph, Node.js, databases and cloud infrastructure.",
  },
  "/experience": {
    title: "Tranzita Systems Experience & BBDNIIT Education",
    description: "Yuvraj Singh's AI engineering work at Tranzita Systems, full-stack internship at Unessa Foundation and B.Tech CSE studies at BBDNIIT, Lucknow (2023–2027).",
  },
  "/achievement": {
    title: "Technical Leadership & Achievements",
    description: "Discover Yuvraj Singh's technical leadership, hackathon participation, developer community workshops and freelance project achievements.",
  },
  "/certificates": {
    title: "Software Engineering Certifications",
    description: "Browse Yuvraj Singh's portfolio of programming, software engineering and information security certifications.",
  },
  "/contact": {
    title: "Contact & Software Development Collaborations",
    description: "Get in touch with Yuvraj Singh, an AI engineer and software developer in Lucknow, for projects, collaborations and career opportunities.",
  },
  "/coding-stats": {
    title: "GitHub, LeetCode & Coding Profiles",
    description: "Find Yuvraj Singh's GitHub, LeetCode and HackerRank profiles for software projects and coding practice.",
  },
} as const;

export type PublicPage = keyof typeof pages;

export function absoluteUrl(path: string) {
  return new URL(path, siteUrl).href;
}

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  image?: string | null,
  imageAlt?: string | null,
): Metadata {
  const fullTitle = path === "/" ? homeTitle : `${title} | ${profile.name}`;
  const url = absoluteUrl(path);
  const socialImage = image
    ? { url: image, alt: imageAlt || `${title} project illustration` }
    : defaultSocialImage;

  return {
    title: path === "/" ? { absolute: homeTitle } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName,
      url,
      title: fullTitle,
      description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: socialImage.url, alt: socialImage.alt }],
    },
  };
}

export function staticPageMetadata(path: PublicPage): Metadata {
  const { title, description } = pages[path];
  return pageMetadata(path, title, description);
}

export const isDeployPreview =
  process.env.CONTEXT === "deploy-preview" ||
  process.env.CONTEXT === "branch-deploy";

export const siteMetadata: Metadata = {
  ...staticPageMetadata("/"),
  metadataBase: new URL(siteUrl),
  alternates: undefined,
  title: {
    default: homeTitle,
    template: `%s | ${profile.name}`,
  },
  applicationName: siteName,
  authors: [{ name: profile.name, url: absoluteUrl("/") }],
  creator: profile.name,
  publisher: profile.name,
  robots: {
    index: !isDeployPreview,
    follow: true,
    googleBot: {
      index: !isDeployPreview,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION?.trim() || undefined,
  },
};
export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteUrl}/#website`,
  name: siteName,
  alternateName: `${profile.name} Portfolio`,
  url: absoluteUrl("/"),
  description: siteDescription,
};