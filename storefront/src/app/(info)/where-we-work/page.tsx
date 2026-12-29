import type { Metadata } from "next";
import Link from "next/link";
import { InfoPage } from "@/components/common/InfoPage";
import { PageHero } from "@/components/common/PageHero";
import { ServiceAreaSection } from "@/components/sections/ServiceAreaSection";
import { CONTACT_INFO } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";
import { CITY_PAGE_AREAS, DELHI_NCR_AREAS, OTHER_CITY_AREAS } from "@/lib/service-areas";

const DESCRIPTION =
  "Solution Sahab installs invisible grills, pleated mesh, partitions and weather screens across India. Both our offices are in New Delhi, so Delhi NCR is our base.";

const TEXT_LINK = "font-semibold text-[#1B4D8E] underline underline-offset-4";

export const metadata: Metadata = buildPageMetadata({
  path: "/where-we-work",
  title: "Where We Work: Pan India Service | Solution Sahab",
  description: DESCRIPTION,
});

export default function WhereWeWorkPage() {
  return (
    <InfoPage>
      <PageHero
        compact
        title="Where We Work"
        description={DESCRIPTION}
        breadcrumbs={[{ label: "Where We Work", href: "/where-we-work" }]}
      />
      <ServiceAreaSection
        id="delhi-ncr"
        title="Delhi NCR, our base"
        intro="Guides for homes and offices in each city of the region."
        areas={DELHI_NCR_AREAS}
      />
      <ServiceAreaSection
        id="city-pages"
        title="Lucknow, Varanasi and Patna"
        intro="Choose a product to see how it works for homes and businesses in your city."
        areas={CITY_PAGE_AREAS}
      />
      <ServiceAreaSection
        id="other-cities"
        title="More cities we have written about"
        intro="Job stories and guides from outside Delhi NCR."
        areas={OTHER_CITY_AREAS}
      />
      <section aria-labelledby="your-city" className="w-full bg-white py-8 sm:py-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <h2 id="your-city" className="text-2xl sm:text-3xl font-semibold text-neutral-950 tracking-tight m-0">
            Your city is not on this page?
          </h2>
          <p className="mt-2 mb-0 max-w-3xl text-sm sm:text-base text-neutral-700 leading-relaxed">
            We take enquiries from anywhere in India. Send your city, photos of the opening and a rough size on{" "}
            <a className={TEXT_LINK} href={CONTACT_INFO.WHATSAPP_URL}>
              WhatsApp
            </a>{" "}
            or through the{" "}
            <Link className={TEXT_LINK} href="/contact-us">
              contact page
            </Link>
            , and we will tell you how the site visit and fitting would work.
          </p>
        </div>
      </section>
    </InfoPage>
  );
}
