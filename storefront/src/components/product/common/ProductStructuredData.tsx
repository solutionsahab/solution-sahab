import React from "react";
import { CONTACT_INFO } from "@/lib/constants";
import { BUSINESS_ID, SERVED_COUNTRY } from "@/components/common/StructuredData";
import { FaqItem } from "@/lib/state/faq-state";

export interface ProductStructuredDataProps {
  productName: string;
  serviceName: string;
  description: string;
  image: string;
  material?: string;
  slug: string;
  faqs?: FaqItem[];
  parentCrumb?: { label: string; href: string };
  areaServed?: readonly string[];
}

export function ProductStructuredData({
  productName,
  serviceName,
  description,
  image,
  material,
  slug,
  faqs,
  parentCrumb,
  areaServed,
}: ProductStructuredDataProps) {
  const productUrl = `https://solutionsahab.com/${slug.replace(/^\//, "")}`;

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${productUrl}#service`,
    name: productName,
    serviceType: `${serviceName} installation`,
    description: material ? `${description} Material: ${material}.` : description,
    image: [image.startsWith("/") ? `https://solutionsahab.com${image}` : image],
    url: productUrl,
    brand: { "@type": "Brand", name: "Solution Sahab" },
    provider: {
      "@type": "HomeAndConstructionBusiness",
      "@id": BUSINESS_ID,
      name: "Solution Sahab",
      url: "https://solutionsahab.com",
      telephone: CONTACT_INFO.PHONE_PRIMARY,
    },
    areaServed: areaServed?.map((city) => ({ "@type": "City", name: city })) ?? SERVED_COUNTRY,
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: productUrl,
      servicePhone: {
        "@type": "ContactPoint",
        telephone: CONTACT_INFO.PHONE_PRIMARY,
        contactType: "sales",
      },
    },
  };

  const crumbs = [
    { name: "Home", item: "https://solutionsahab.com" },
    { name: "Products", item: "https://solutionsahab.com/#products-showcase" },
    ...(parentCrumb
      ? [{ name: parentCrumb.label, item: `https://solutionsahab.com${parentCrumb.href}` }]
      : []),
    { name: productName, item: productUrl },
  ];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      ...crumb,
    })),
  };

  const faqSchema =
    faqs && faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </>
  );
}
