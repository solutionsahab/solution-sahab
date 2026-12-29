"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { useNavState } from "@/lib/state/nav-state";
import { ASSETS, CONTACT_INFO } from "@/lib/constants";
import { FACTS } from "@/lib/facts";
import { INVISIBLE_GRILL_USE_CASE_LINKS as USE_CASE_NAV } from "@/lib/site-links";

export function Header({ cityServed }: { cityServed?: string }) {
  const {
    isMobileMenuOpen,
    openDropdown,
    toggleMobileMenu,
    closeMobileMenu,
    toggleDropdown,
    closeDropdown,
  } = useNavState();

  const logoUrl = ASSETS.LOGO_LOCAL;

  React.useEffect(() => {
    if (!openDropdown && !isMobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      closeDropdown();
      closeMobileMenu();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [openDropdown, isMobileMenuOpen, closeDropdown, closeMobileMenu]);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex flex-col">
      <div className="bg-inverse-surface text-inverse-on-surface py-1 sm:py-1.5 px-3 sm:px-4 text-center border-b border-inverse-surface/10 shadow-[0_1px_4px_rgba(0,0,0,0.05)]">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 sm:gap-3 font-caption-caps text-[10px] sm:text-caption-caps tracking-wider uppercase">
          <span>{cityServed ? `Site visit across ${cityServed}` : FACTS.serviceAreaLabel}</span>
          <span className="opacity-40" aria-hidden="true">
            |
          </span>
          <Link
            className="py-1.5 -my-1.5 text-primary-fixed hover:underline flex items-center gap-1 font-bold whitespace-nowrap"
            href={`tel:${CONTACT_INFO.PHONE_PRIMARY_RAW}`}
            aria-label="Call Solution Sahab"
          >
           
            {CONTACT_INFO.PHONE_PRIMARY}
          </Link>
        </div>
      </div>

      <header className="h-16 sm:h-20 bg-surface-container-lowest/95 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-surface-container">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-3 sm:gap-4">
          <Link
            className="flex items-center group focus:outline-none focus:ring-2 focus:ring-primary rounded-lg p-0.5 shrink-0"
            href="/"
            aria-label="Solution Sahab Home"
          >
            <Image
              alt="Solution Sahab - Architectural Safety & Fenestration"
              className="h-6 sm:h-10 md:h-12 w-auto object-contain"
              src={logoUrl}
              width={256}
              height={45}
              priority
            />
          </Link>

          <nav
            className="hidden xl:flex items-center gap-7 h-full"
            aria-label="Main Navigation"
          >
            <div className="relative group h-full flex items-center">
              <button
                type="button"
                className="font-label-md text-label-md text-on-surface hover:text-primary transition-colors py-2 flex items-center gap-1 font-semibold rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                onClick={() => toggleDropdown("products")}
                aria-expanded={openDropdown === "products"}
              >
                Products
                <span
                  className="material-symbols-outlined text-[18px] text-secondary transition-transform group-hover:rotate-180"
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>
              <div
                className={`absolute top-full left-0 w-80 max-h-[70vh] overflow-y-auto bg-surface-container-lowest shadow-2xl rounded-xl p-3 ${
                  openDropdown === "products"
                    ? "visible opacity-100 translate-y-0 pointer-events-auto"
                    : "invisible opacity-0 translate-y-2 pointer-events-none group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto"
                } transition-all duration-200 border border-surface-container grid grid-cols-1 gap-1`}
              >
                <Link
                  className="p-2.5 rounded-lg hover:bg-surface-container-low transition-colors block"
                  href="/invisible-grills"
                  onClick={() => {
                    closeMobileMenu();
                    closeDropdown();
                  }}
                >
                  <div className="font-label-md text-label-md text-on-surface font-semibold">
                    Invisible Grills
                  </div>
                </Link>
                {USE_CASE_NAV.map((item) => (
                  <Link
                    key={item.href}
                    className="py-1.5 pl-6 pr-2.5 rounded-lg hover:bg-surface-container-low transition-colors block text-sm text-slate-600"
                    href={item.href}
                    onClick={() => {
                      closeMobileMenu();
                      closeDropdown();
                    }}
                  >
                    {item.label}
                  </Link>
                ))}
                <Link
                  className="p-2.5 rounded-lg hover:bg-surface-container-low transition-colors block"
                  href="/pleated-mesh"
                  onClick={() => {
                    closeMobileMenu();
                    closeDropdown();
                  }}
                >
                  <div className="font-label-md text-label-md text-on-surface font-semibold">
                    Pleated Mosquito Mesh
                  </div>
                </Link>
                <Link
                  className="p-2.5 rounded-lg hover:bg-surface-container-low transition-colors block"
                  href="/honeycomb-partition"
                  onClick={() => {
                    closeMobileMenu();
                    closeDropdown();
                  }}
                >
                  <div className="font-label-md text-label-md text-on-surface font-semibold">
                    Honeycomb Partitions
                  </div>
                </Link>
                <Link
                  className="p-2.5 rounded-lg hover:bg-surface-container-low transition-colors block"
                  href="/aluminum-mesh-partition"
                  onClick={() => {
                    closeMobileMenu();
                    closeDropdown();
                  }}
                >
                  <div className="font-label-md text-label-md text-on-surface font-semibold">
                    Aluminum Security Mesh
                  </div>
                </Link>
                <Link
                  className="p-2.5 rounded-lg hover:bg-surface-container-low transition-colors block"
                  href="/automatic-weather-screen"
                  onClick={() => {
                    closeMobileMenu();
                    closeDropdown();
                  }}
                >
                  <div className="font-label-md text-label-md text-on-surface font-semibold">
                    Automatic Weather Screens
                  </div>
                </Link>
                <Link
                  className="p-2.5 rounded-lg hover:bg-surface-container-low transition-colors block"
                  href="/skylight"
                  onClick={() => {
                    closeMobileMenu();
                    closeDropdown();
                  }}
                >
                  <div className="font-label-md text-label-md text-on-surface font-semibold">
                    Skylight
                  </div>
                </Link>
                <Link
                  className="p-2.5 rounded-lg hover:bg-surface-container-low transition-colors block"
                  href="/retractable-roof"
                  onClick={() => {
                    closeMobileMenu();
                    closeDropdown();
                  }}
                >
                  <div className="font-label-md text-label-md text-on-surface font-semibold">
                    Retractable Roof
                  </div>
                </Link>
                <Link
                  className="p-2.5 rounded-lg hover:bg-surface-container-low transition-colors block"
                  href="/ceiling-cloth-hanger"
                  onClick={() => {
                    closeMobileMenu();
                    closeDropdown();
                  }}
                >
                  <div className="font-label-md text-label-md text-on-surface font-semibold">
                    Ceiling Cloth Hangers
                  </div>
                </Link>
              </div>
            </div>

            <div className="relative group h-full flex items-center">
              <button
                type="button"
                className="font-label-md text-label-md text-on-surface hover:text-primary transition-colors py-2 flex items-center gap-1 font-semibold rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                onClick={() => toggleDropdown("about")}
                aria-expanded={openDropdown === "about"}
              >
                About Us
                <span
                  className="material-symbols-outlined text-[18px] text-secondary transition-transform group-hover:rotate-180"
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>
              <div
                className={`absolute top-full left-0 w-56 bg-surface-container-lowest shadow-2xl rounded-xl p-3 ${
                  openDropdown === "about"
                    ? "visible opacity-100 translate-y-0 pointer-events-auto"
                    : "invisible opacity-0 translate-y-2 pointer-events-none group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto"
                } transition-all duration-200 border border-surface-container flex flex-col gap-1`}
              >
                <Link
                  className="p-2.5 rounded-lg hover:bg-surface-container-low font-label-md text-label-md text-on-surface font-medium block"
                  href="/who-we-are"
                  onClick={() => {
                    closeMobileMenu();
                    closeDropdown();
                  }}
                >
                  Who We Are
                </Link>
                <Link
                  className="p-2.5 rounded-lg hover:bg-surface-container-low font-label-md text-label-md text-on-surface font-medium block"
                  href="/gallery"
                  onClick={() => {
                    closeMobileMenu();
                    closeDropdown();
                  }}
                >
                  Gallery
                </Link>
                <Link
                  className="p-2.5 rounded-lg hover:bg-surface-container-low font-label-md text-label-md text-on-surface font-medium block"
                  href="/our-team"
                  onClick={() => {
                    closeMobileMenu();
                    closeDropdown();
                  }}
                >
                  Our Team
                </Link>
                <Link
                  className="p-2.5 rounded-lg hover:bg-surface-container-low font-label-md text-label-md text-on-surface font-medium block"
                  href="/where-we-work"
                  onClick={() => {
                    closeMobileMenu();
                    closeDropdown();
                  }}
                >
                  Where We Work
                </Link>
                <Link
                  className="p-2.5 rounded-lg hover:bg-surface-container-low font-label-md text-label-md text-on-surface font-medium block"
                  href="/privacy-policy"
                  onClick={() => {
                    closeMobileMenu();
                    closeDropdown();
                  }}
                >
                  Privacy Policy
                </Link>
              </div>
            </div>

            <Link
              className="font-label-md text-label-md text-on-surface hover:text-primary transition-colors py-2 font-semibold"
              href="/blog-list"
            >
              Blog
            </Link>
            <Link
              className="font-label-md text-label-md text-on-surface hover:text-primary transition-colors py-2 font-semibold"
              href="/#customer-videos"
            >
              Reviews
            </Link>
            <Link
              className="font-label-md text-label-md text-on-surface hover:text-primary transition-colors py-2 font-semibold"
              href="/contact-us"
            >
              Contact Us
            </Link>
            <Link
              className="font-label-md text-label-md text-on-surface hover:text-primary transition-colors py-2 font-semibold"
              href="/razorpaymesolutionsahab8809"
            >
              Pay Online
            </Link>
          </nav>

          <div className="flex items-center gap-3 shrink-0">

            <div className="hidden sm:flex">
            <Button
              href="/#quick-booking"
              variant="primary"
              size="sm"
              className=""
            >
              Book Site Visit
            </Button>

            </div>

            <button
              type="button"
              className="xl:hidden w-10 h-10 flex items-center justify-center rounded-xl text-on-surface hover:bg-surface-container active:bg-surface-container-high focus:outline-none focus:ring-2 focus:ring-primary transition-colors shrink-0"
              onClick={toggleMobileMenu}
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle Navigation Menu"
            >
              <span
                className="material-symbols-outlined text-[26px]"
                aria-hidden="true"
              >
                {isMobileMenuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div
            className="xl:hidden bg-surface-container-lowest border-b border-surface-container px-4 sm:px-6 py-5 shadow-2xl max-h-[calc(100vh-4rem)] overflow-y-auto"
            id="mobile-menu"
          >
            <div className="flex flex-col gap-3">
              <div className="pb-3 border-b border-slate-100">
                <Button
                  href="/#quick-booking"
                  variant="primary"
                  size="md"
                  fullWidth
                  icon="calendar_month"
                  iconPosition="left"
                  onClick={closeMobileMenu}
                >
                  Book Site Visit
                </Button>
              </div>

              <div className="pb-3 border-b border-slate-100">
                <div className="font-label-md text-label-md font-bold text-on-surface mb-2">
                  Our Products
                </div>
                <div className="flex flex-col gap-2 pl-2">
                  <Link
                    href="/invisible-grills"
                    className="font-body-md text-slate-700 hover:text-primary py-1"
                    onClick={closeMobileMenu}
                  >
                    Invisible Grills
                  </Link>
                  {USE_CASE_NAV.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="font-body-md text-sm text-slate-600 hover:text-primary py-1 pl-4"
                      onClick={closeMobileMenu}
                    >
                      {item.label}
                    </Link>
                  ))}
                  <Link
                    href="/pleated-mesh"
                    className="font-body-md text-slate-700 hover:text-primary py-1"
                    onClick={closeMobileMenu}
                  >
                    Pleated Mosquito Mesh
                  </Link>
                  <Link
                    href="/honeycomb-partition"
                    className="font-body-md text-slate-700 hover:text-primary py-1"
                    onClick={closeMobileMenu}
                  >
                    Honeycomb Folding Partitions
                  </Link>
                  <Link
                    href="/aluminum-mesh-partition"
                    className="font-body-md text-slate-700 hover:text-primary py-1"
                    onClick={closeMobileMenu}
                  >
                    Aluminum Security Mesh
                  </Link>
                  <Link
                    href="/automatic-weather-screen"
                    className="font-body-md text-slate-700 hover:text-primary py-1"
                    onClick={closeMobileMenu}
                  >
                    Automatic Weather Screens
                  </Link>
                  <Link
                    href="/skylight"
                    className="font-body-md text-slate-700 hover:text-primary py-1"
                    onClick={closeMobileMenu}
                  >
                    Skylight
                  </Link>
                  <Link
                    href="/retractable-roof"
                    className="font-body-md text-slate-700 hover:text-primary py-1"
                    onClick={closeMobileMenu}
                  >
                    Retractable Roof
                  </Link>
                  <Link
                    href="/ceiling-cloth-hanger"
                    className="font-body-md text-slate-700 hover:text-primary py-1"
                    onClick={closeMobileMenu}
                  >
                    Ceiling Cloth Hangers
                  </Link>
                </div>
              </div>

              <div className="pb-3 border-b border-slate-100">
                <div className="font-label-md text-label-md font-bold text-on-surface mb-2">
                  Solutions By Space
                </div>
                <div className="flex flex-col gap-2 pl-2">
                  <Link
                    href="/#audience-solutions"
                    className="font-body-md text-slate-700 hover:text-primary py-1"
                    onClick={closeMobileMenu}
                  >
                    Residential High-Rise Safety
                  </Link>
                  <Link
                    href="/#audience-solutions"
                    className="font-body-md text-slate-700 hover:text-primary py-1"
                    onClick={closeMobileMenu}
                  >
                    Commercial &amp; Hospitality
                  </Link>
                  <Link
                    href="/#audience-solutions"
                    className="font-body-md text-slate-700 hover:text-primary py-1"
                    onClick={closeMobileMenu}
                  >
                    Architects &amp; Designers
                  </Link>
                </div>
              </div>

              <div className="pb-3 border-b border-slate-100">
                <div className="font-label-md text-label-md font-bold text-on-surface mb-2">
                  About Us
                </div>
                <div className="flex flex-col gap-2 pl-2">
                  <Link
                    href="/who-we-are"
                    className="font-body-md text-slate-700 hover:text-primary py-1"
                    onClick={closeMobileMenu}
                  >
                    Who We Are
                  </Link>
                  <Link
                    href="/gallery"
                    className="font-body-md text-slate-700 hover:text-primary py-1"
                    onClick={closeMobileMenu}
                  >
                    Gallery
                  </Link>
                  <Link
                    href="/our-team"
                    className="font-body-md text-slate-700 hover:text-primary py-1"
                    onClick={closeMobileMenu}
                  >
                    Our Team
                  </Link>
                  <Link
                    href="/where-we-work"
                    className="font-body-md text-slate-700 hover:text-primary py-1"
                    onClick={closeMobileMenu}
                  >
                    Where We Work
                  </Link>
                  <Link
                    href="/privacy-policy"
                    className="font-body-md text-slate-700 hover:text-primary py-1"
                    onClick={closeMobileMenu}
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    href="/blog-list"
                    className="font-body-md text-slate-700 hover:text-primary py-1"
                    onClick={closeMobileMenu}
                  >
                    Blog
                  </Link>
                </div>
              </div>

              <Link
                href="/#how-it-works"
                className="font-label-md text-label-md font-semibold text-on-surface hover:text-primary py-1.5"
                onClick={closeMobileMenu}
              >
                How Our Process Works
              </Link>
              <Link
                href="/contact-us"
                className="font-label-md text-label-md font-semibold text-on-surface hover:text-primary py-1.5"
                onClick={closeMobileMenu}
              >
                Contact Us
              </Link>
              <Link
                href="/#customer-videos"
                className="font-label-md text-label-md font-semibold text-on-surface hover:text-primary py-1.5"
                onClick={closeMobileMenu}
              >
                Customer Reviews
              </Link>
              <Link
                href="/#faqs"
                className="font-label-md text-label-md font-semibold text-on-surface hover:text-primary py-1.5"
                onClick={closeMobileMenu}
              >
                Frequently Asked Questions
              </Link>
              <Link
                href="/razorpaymesolutionsahab8809"
                className="font-label-md text-label-md font-semibold text-on-surface hover:text-primary py-1.5"
                onClick={closeMobileMenu}
              >
                Pay Online
              </Link>

              <div className="pt-3 flex flex-col gap-2.5 border-t border-slate-100">
                <Button
                  href={`tel:${CONTACT_INFO.PHONE_PRIMARY_RAW}`}
                  variant="outline"
                  size="md"
                  fullWidth
                  icon="call"
                  iconPosition="left"
                >
                  Call {CONTACT_INFO.PHONE_PRIMARY}
                </Button>
                <Button
                  href={CONTACT_INFO.WHATSAPP_URL}
                  variant="whatsapp"
                  size="md"
                  fullWidth
                  icon="chat"
                  iconPosition="left"
                >
                  WhatsApp Us Direct
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}
