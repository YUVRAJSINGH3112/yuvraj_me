import { profile } from "@/data/profile";
import { experiences } from "@/data/experience";
import { educations } from "@/data/education";
import { absoluteUrl, siteDescription, siteName } from "@/lib/seo";

export default function StructuredData() {
  const personId = absoluteUrl("/#person");
  const websiteId = absoluteUrl("/#website");
  const profilePageId = absoluteUrl("/#profilepage");
  const currentWork = experiences[0];
  const currentEducation = educations[0];
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        jobTitle: profile.role,
        description: siteDescription,
        url: absoluteUrl("/"),
        image: absoluteUrl(profile.image),
        mainEntityOfPage: { "@id": profilePageId },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lucknow",
          addressRegion: "Uttar Pradesh",
          addressCountry: "IN",
        },
        knowsAbout: profile.specializations,
        worksFor: {
          "@type": "Organization",
          name: currentWork.company,
        },
        affiliation: {
          "@type": "EducationalOrganization",
          name: currentEducation.institution,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Lucknow",
            addressCountry: "IN",
          },
        },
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
        creator: { "@id": personId },
        about: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: absoluteUrl("/"),
        name: siteName,
        description: siteDescription,
        inLanguage: "en-IN",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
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
