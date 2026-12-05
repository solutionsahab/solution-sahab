"use client";
// WebMCP (webmachinelearning.github.io/webmcp): read-only tools an in-browser AI agent can call.
// The API is experimental, so nothing happens in browsers without it. Booking stays a declarative
// form tool (BookingSection.tsx) so the visitor still presses the submit button.
import { useEffect } from "react";
import { CONTACT_INFO } from "@/lib/constants";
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
      "Solution Sahab's phone numbers, WhatsApp, email, office addresses, opening hours and the Delhi NCR cities served.",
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
      citiesServed: CONTACT_INFO.SERVED_CITIES,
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
    // The current spec puts it on document; early builds used navigator.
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
        // Already registered or API shape changed: the page works the same without it.
      }
    }
    return () => {
      controller.abort();
      // Early builds had no signal option, only unregisterTool.
      for (const tool of TOOLS) {
        try {
          modelContext.unregisterTool?.(tool.name);
        } catch {
          // Already removed by the abort.
        }
      }
    };
  }, []);

  return null;
}
