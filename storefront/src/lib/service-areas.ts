import { getBlogPost } from "@/lib/blog";
import { CITIES, CITY_KEYS, CITY_PAGES } from "@/lib/city-pages";

export interface AreaLink {
  label: string;
  href: string;
}

export interface ServiceArea {
  name: string;
  links: AreaLink[];
}

function postLink(slug: string): AreaLink {
  const post = getBlogPost(slug);
  if (!post) throw new Error(`Service area links to a missing post: ${slug}`);
  return { label: post.title, href: `/${slug}` };
}

function areaWithPosts(name: string, slugs: string[]): ServiceArea {
  return { name, links: slugs.map(postLink) };
}

export const CITY_PAGE_AREAS: ServiceArea[] = CITY_KEYS.map((cityKey) => ({
  name: `${CITIES[cityKey].name}, ${CITIES[cityKey].state}`,
  links: Object.values(CITY_PAGES)
    .filter((page) => page.slug.endsWith(`/${cityKey}`))
    .map((page) => ({ label: page.hero.productName, href: `/${page.slug}` })),
}));

export const OTHER_CITY_AREAS: ServiceArea[] = [
  areaWithPosts("Hisar, Haryana", ["invisible-grill-installation-at-parul-ent-skin-laser-center-hisar"]),
  areaWithPosts("Danapur, Patna", [
    "invisible-grill-installation-in-danapur-patna-or-balcony-safety-solutions-by-solution-sahab",
  ]),
  areaWithPosts("Dehradun, Uttarakhand", ["barrier-free-mesh-dehradun"]),
  areaWithPosts("Vrindavan and Mathura, Uttar Pradesh", ["invisible-grill-for-rooftop-in-vrindavan-mathura"]),
  areaWithPosts("Sonipat, Haryana", ["pleated-mesh-for-balcony-sonipat", "honeycomb-mesh-sonipat"]),
  areaWithPosts("Gohana, Haryana", ["invisible-grill-gohana"]),
];

export const DELHI_NCR_AREAS: ServiceArea[] = [
  areaWithPosts("Delhi", [
    "invisible-grill-delhi",
    "invisible-grill-in-dwarka-delhi",
    "pleated-mesh-in-rohini",
    "skylight-installation-in-delhi",
  ]),
  areaWithPosts("Gurugram", ["invisible-grill-in-gurugram", "pleated-mesh-in-gurugram"]),
  areaWithPosts("Noida", ["invisible-grill-in-noida", "pleated-mesh-in-noida", "honeycomb-partition-in-noida"]),
  areaWithPosts("Greater Noida", ["invisible-grill-in-greater-noida-west", "pleated-mesh-in-greater-noida"]),
  areaWithPosts("Ghaziabad", ["invisible-grill-in-ghaziabad", "pleated-mesh-in-ghaziabad"]),
  areaWithPosts("Faridabad", ["invisible-grill-in-faridabad", "pleated-mesh-in-faridabad"]),
];
