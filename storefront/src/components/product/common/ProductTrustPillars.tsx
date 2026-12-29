import React from "react";
import Image from "next/image";
import { Carousel } from "@/components/common/Carousel";
import { ASSETS } from "@/lib/constants";

export interface TrustPillarItem {
  title: string;
  desc: string;
}

export interface ProductTrustPillarsProps {
  title?: string;
  subtitle?: string;
  pillars?: TrustPillarItem[];
  showCertificates?: boolean;
}

const DEFAULT_CERTIFICATES = [
  {
    title: "ISO-9001:2015 Quality Certificate",
    alt: "Solution Sahab ISO-9001:2015 Quality Certification",
    src: ASSETS.CERTIFICATES.ISO_9001,
  },
  {
    title: "Cable Metal Composition Report",
    alt: "Laboratory report listing the metals in a Solution Sahab wire rope sample",
    src: ASSETS.CERTIFICATES.CABLE_COMPOSITION,
  },
  {
    title: "Aluminium 6063-T6 Test Certificate",
    alt: "Jindal Aluminium test certificate for 6063-T6 sections supplied to Solution Sahab",
    src: ASSETS.CERTIFICATES.ALUMINIUM_ALLOY,
  },
];

export function ProductTrustPillars({
  title = "Why Choose Solution Sahab?",
  subtitle = "At Solution Sahab, we take pride in providing certified, high-grade architectural installations for residential and commercial spaces across Delhi NCR.",
  pillars,
  showCertificates = true,
}: ProductTrustPillarsProps) {
  return (
    <section className="w-full bg-neutral-50/70 py-10 sm:py-12 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="max-w-3xl mb-6">
          <h2 className="text-2xl sm:text-3xl font-gilroy font-extrabold text-neutral-950 tracking-tight m-0 mb-2">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 leading-relaxed font-body m-0">
            {subtitle}
          </p>
        </div>

        {pillars && pillars.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="bg-white border border-neutral-200 p-4 sm:p-5 flex flex-col justify-start"
              >
                <h3 className="text-base font-gilroy font-bold text-neutral-950 mb-1">
                  {p.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-body m-0">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        )}

        {showCertificates && (
          <div className="border border-neutral-200 bg-white p-4 sm:p-6">
            <div className="mb-4">
              <h3 className="text-base sm:text-lg font-gilroy font-bold text-neutral-950 m-0">
                Verified Laboratory Testing &amp; ISO-9001:2015 Approved
              </h3>
            </div>

            <Carousel label="Test certificates" className="flex gap-4 overflow-x-auto snap-x snap-mandatory sm:grid sm:grid-cols-3 sm:overflow-visible [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {DEFAULT_CERTIFICATES.map((cert) => (
                <div key={cert.title} className="shrink-0 snap-start w-[60%] sm:w-auto border border-neutral-200 bg-neutral-50 p-3">
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-neutral-200 border border-neutral-200 mb-2">
                    <Image
                      alt={cert.alt}
                      className="w-full h-full object-contain"
                      src={cert.src}
                      width={400}
                      height={550}
                      loading="lazy"
                    />
                  </div>
                  <span className="text-xs font-gilroy font-bold text-neutral-900 block text-center">
                    {cert.title}
                  </span>
                </div>
              ))}
            </Carousel>
          </div>
        )}
      </div>
    </section>
  );
}
