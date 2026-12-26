import type { Metadata } from "next";
import { profile } from "@/data/profile";

// The confirmed production origin is also used for local builds and deploy previews.
export const siteUrl = new URL(
  process.env.SITE_URL || "https://yuvraj-site.netlify.app",
).origin;
export const siteName = `${profile.name} Portfolio`;
export const homeTitle = `${profile.name} | ${profile.role}`;
export const siteDescription =
  "Yuvraj Singh is an AI engineer and software developer in Lucknow, India, building agentic AI, RAG applications, scalable backends and full-stack systems.";
export const defaultSocialImage = {
  url: "/images/og-image.png",
  width: 1200,
  height: 630,
  alt: "Yuvraj Singh — AI Engineer & Software Developer",
};

export const pages = {
  "/": { title: homeTitle, description: siteDescription },
  "/projects": {
    title: "Projects",
    description: "Explore Yuvraj Singh's AI, backend and full-stack software projects, including autonomous agents, web applications and cloud-based systems.",
  },
  "/skills": {
    title: "Technical Skills",
    description: "Explore Yuvraj Singh's technical toolkit across AI engineering, programming languages, frontend, backend, databases and cloud infrastructure.",
  },
  "/experience": {
    title: "Work Experience & Education",
    description: "Explore Yuvraj Singh's AI engineering and full-stack development experience, technologies, and computer science education.",
  },
  "/achievement": {
    title: "Achievements",
    description: "Discover Yuvraj Singh's technical leadership, hackathon participation, developer community workshops and freelance project achievements.",
  },
  "/certificates": {
    title: "Certifications",
    description: "Browse Yuvraj Singh's portfolio of programming, software engineering and information security certifications.",
  },
  "/contact": {
    title: "Contact",
    description: "Get in touch with Yuvraj Singh, an AI engineer and software developer in Lucknow, for projects, collaborations and career opportunities.",
  },
  "/coding-stats": {
    title: "Coding Profiles",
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
): Metadata {
  const fullTitle = path === "/" ? homeTitle : `${title} | ${profile.name}`;
  const url = absoluteUrl(path);
  const socialImage = image
    ? { url: image, alt: `${title} — project by ${profile.name}` }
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
