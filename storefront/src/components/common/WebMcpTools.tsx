"use client";
import { useEffect } from "react";
import { CONTACT_INFO } from "@/lib/constants";
import { FACTS } from "@/lib/facts";
import { PRODUCT_LINKS } from "@/lib/site-links";

const SITE = "https://solutionsahab.com";

interface ModelContextLike {
  registerTool(
    tool: {
      name: string;
      description: string;
      inputSchema: object;
      annotations?: { readOnlyHint?: boolean };
      execute: () => Promise<unknown>;
    },
    options?: { signal?: AbortSignal },
  ): unknown;
  unregisterTool?(name: string): void;
}

const TOOLS = [
  {
    name: "get_contact_details",
    description:
      "Solution Sahab's phone numbers, WhatsApp, email, office addresses, opening hours and service area.",
    data: {
      phones: [
        CONTACT_INFO.PHONE_PRIMARY,
        CONTACT_INFO.PHONE_ALT_1,
        CONTACT_INFO.PHONE_ALT_2,
        CONTACT_INFO.PHONE_ALT_3,
      ],
      whatsapp: CONTACT_INFO.WHATSAPP_URL,
      email: CONTACT_INFO.EMAIL,
      headOffice: CONTACT_INFO.HEAD_OFFICE,
      branchOffice: CONTACT_INFO.BRANCH_OFFICE,
      openingHours: "Every day, 09:00 to 20:00",
      serviceArea: FACTS.serviceAreaLabel,
      bookSiteVisit: `${SITE}/#booking-form`,
    },
  },
  {
    name: "list_products",
    description:
      "Products Solution Sahab makes and installs, each with a short description and its page URL.",
    data: PRODUCT_LINKS.map((p) => ({
      name: p.label,
      description: p.description,
      url: `${SITE}${p.href}`,
    })),
  },
];

export function WebMcpTools() {
  useEffect(() => {
    const modelContext = ((document as { modelContext?: ModelContextLike }).modelContext ??
      (navigator as { modelContext?: ModelContextLike }).modelContext);
    if (typeof modelContext?.registerTool !== "function") return;

    const controller = new AbortController();
    for (const tool of TOOLS) {
      try {
        void Promise.resolve(
          modelContext.registerTool(
            {
              name: tool.name,
              description: tool.description,
              inputSchema: { type: "object", properties: {} },
              annotations: { readOnlyHint: true },
              execute: async () => tool.data,
            },
            { signal: controller.signal },
          ),
        ).catch(() => {});
      } catch {
      }
    }
    return () => {
      controller.abort();
      for (const tool of TOOLS) {
        try {
          modelContext.unregisterTool?.(tool.name);
        } catch {
        }
      }
    };
  }, []);

  return null;
}
