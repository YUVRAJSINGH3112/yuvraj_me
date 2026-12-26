import { profile } from "@/data/profile";
import { absoluteUrl, siteDescription, siteName } from "@/lib/seo";

export default function StructuredData() {
  const personId = absoluteUrl("/#person");
  const websiteId = absoluteUrl("/#website");
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        jobTitle: profile.role,
        url: absoluteUrl("/"),
        image: absoluteUrl(profile.image),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lucknow",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
        knowsAbout: profile.specializations,
        sameAs: Object.values(profile.links),
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: absoluteUrl("/"),
        name: siteName,
        description: siteDescription,
        inLanguage: "en-IN",
        publisher: { "@id": personId },
        about: { "@id": personId },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
