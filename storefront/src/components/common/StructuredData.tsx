// File: src/components/common/StructuredData.tsx
import React from "react";
import { ASSETS, CONTACT_INFO } from "@/lib/constants";
import { PRODUCT_LINKS } from "@/lib/site-links";

export const BUSINESS_ID = "https://solutionsahab.com/#business";
export const ORGANIZATION_ID = "https://solutionsahab.com/#organization";

const HEAD_OFFICE_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: CONTACT_INFO.HEAD_OFFICE,
  addressLocality: "New Delhi",
  addressRegion: "Delhi",
  postalCode: "110041",
  addressCountry: "IN",
};

const BRANCH_OFFICE_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: CONTACT_INFO.BRANCH_OFFICE,
  addressLocality: "New Delhi",
  addressRegion: "Delhi",
  postalCode: "110068",
  addressCountry: "IN",
};

const DESCRIPTION =
  "Engineered architectural safety & luxury fenestration systems: custom invisible grills, pleated mosquito mesh, honeycomb partitions, and security screens across Delhi NCR.";

const AREA_SERVED = CONTACT_INFO.SERVED_CITIES.map((name) => ({ "@type": "City", name }));

const CONTACT_POINTS = [
  CONTACT_INFO.PHONE_PRIMARY,
  CONTACT_INFO.PHONE_ALT_1,
  CONTACT_INFO.PHONE_ALT_2,
  CONTACT_INFO.PHONE_ALT_3,
].map((telephone) => ({
  "@type": "ContactPoint",
  telephone,
  contactType: "customer service",
  areaServed: "IN",
  availableLanguage: ["en", "hi"],
}));

const SAME_AS = [CONTACT_INFO.GOOGLE_MAPS_URL, CONTACT_INFO.INSTAGRAM_URL, CONTACT_INFO.YOUTUBE_URL];

export function StructuredData() {
  // The company as a whole: both offices, all contact numbers and social profiles.
  const organizationSchema = {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "Solution Sahab",
    url: "https://solutionsahab.com",
    logo: { "@type": "ImageObject", url: "https://solutionsahab.com/images/logo.png" },
    image: `https://solutionsahab.com${ASSETS.HERO_IMAGE_HOME}`,
    description: DESCRIPTION,
    email: CONTACT_INFO.EMAIL,
    telephone: CONTACT_INFO.PHONE_PRIMARY,
    address: [HEAD_OFFICE_ADDRESS, BRANCH_OFFICE_ADDRESS],
    areaServed: AREA_SERVED,
    contactPoint: CONTACT_POINTS,
    sameAs: SAME_AS,
  };

  const localBusinessSchema = {
    // LocalBusiness listed too: some parsers don't map the subtype to LocalBusiness/Organization.
    "@type": ["HomeAndConstructionBusiness", "LocalBusiness"],
    "@id": BUSINESS_ID,
    name: "Solution Sahab",
    alternateName: "Solution Sahab",
    url: "https://solutionsahab.com",
    logo: "https://solutionsahab.com/images/logo.png",
    image: `https://solutionsahab.com${ASSETS.HERO_IMAGE_HOME}`,
    description: DESCRIPTION,
    telephone: CONTACT_INFO.PHONE_PRIMARY,
    email: CONTACT_INFO.EMAIL,
    parentOrganization: { "@id": ORGANIZATION_ID },
    address: HEAD_OFFICE_ADDRESS,
    geo: {
      "@type": "GeoCoordinates",
      latitude: "28.6692",
      longitude: "77.0654",
    },
    areaServed: AREA_SERVED,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "20:00",
      },
    ],
    hasMap: CONTACT_INFO.GOOGLE_MAPS_URL,
    contactPoint: CONTACT_POINTS,
    sameAs: SAME_AS,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Solution Sahab products and installation",
      itemListElement: PRODUCT_LINKS.map((p) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: p.label,
          description: p.description,
          url: `https://solutionsahab.com${p.href}`,
          provider: { "@id": BUSINESS_ID },
        },
      })),
    },
  };

  // One script per node, so parsers that skip @graph still see each type.
  const nodes = [
    organizationSchema,
    localBusinessSchema,
    {
      "@type": "WebSite",
      "@id": "https://solutionsahab.com/#website",
      name: "Solution Sahab",
      url: "https://solutionsahab.com",
      inLanguage: "en-IN",
      publisher: { "@id": ORGANIZATION_ID },
    },
  ];

  return (
    <>
      {nodes.map((node) => (
        <script
          key={node["@id"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({ "@context": "https://schema.org", ...node }),
          }}
        />
      ))}
    </>
  );
}
