import Link from "next/link";
import type { ServiceArea } from "@/lib/service-areas";

interface ServiceAreaSectionProps {
  id: string;
  title: string;
  intro: string;
  areas: ServiceArea[];
}

export function ServiceAreaSection({ id, title, intro, areas }: ServiceAreaSectionProps) {
  return (
    <section aria-labelledby={id} className="w-full bg-white py-8 sm:py-10 border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <h2 id={id} className="text-2xl sm:text-3xl font-semibold text-neutral-950 tracking-tight m-0">
          {title}
        </h2>
        <p className="mt-2 mb-6 max-w-3xl text-sm sm:text-base text-neutral-600 leading-relaxed">{intro}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-7">
          {areas.map((area) => (
            <div key={area.name}>
              <h3 className="text-base font-gilroy font-extrabold text-neutral-950 m-0 mb-2">{area.name}</h3>
              <ul className="list-none m-0 p-0">
                {area.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block py-1.5 text-sm text-[#1B4D8E] leading-snug underline underline-offset-4 decoration-neutral-300 hover:decoration-current focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4D8E]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
