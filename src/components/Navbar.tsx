"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { ORIGINAL_EIGHT_SERVICES } from "@/lib/data";
import { BrandLogo } from "./BrandLogo";
import { ServiceIcon } from "./ServiceIcon";
import { ThemeToggleButton } from "./ThemeToggleButton";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", hasMegaMenu: true },
  { label: "Packages", href: "/packages" },
  { label: "AI & Automation", href: "/ai-automation" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname() || "/";
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const [prevPathname, setPrevPathname] = useState(pathname);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMegaOpen(false);
    setMobileOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openMega = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => setMegaOpen(false), 140);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-brand-blue focus:text-white focus:px-4 focus:py-2 focus:rounded"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-50 bg-brand-white border-b border-brand-border transition-colors duration-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 lg:h-[72px] items-center justify-between gap-4">
            <BrandLogo />

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-0.5 xl:gap-1"
            >
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                if (item.hasMegaMenu) {
                  return (
                    <div
                      key={item.href}
                      className="relative"
                      onMouseEnter={openMega}
                      onMouseLeave={scheduleCloseMega}
                    >
                      <Link
                        href={item.href}
                        onFocus={openMega}
                        aria-expanded={megaOpen}
                        className={`inline-flex items-center gap-1 whitespace-nowrap px-2.5 xl:px-3.5 py-2 text-[13px] xl:text-sm font-medium transition-colors rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue ${
                          isActive
                            ? "text-brand-ink-blue"
                            : "text-brand-navy hover:text-brand-ink-blue"
                        }`}
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                            megaOpen ? "rotate-180 text-brand-cyan" : ""
                          }`}
                        />
                      </Link>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`whitespace-nowrap px-2.5 xl:px-3.5 py-2 text-[13px] xl:text-sm font-medium transition-colors rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue ${
                      isActive
                        ? "text-brand-ink-blue"
                        : "text-brand-navy hover:text-brand-ink-blue"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Theme Toggle, Primary CTA & Mobile Trigger */}
            <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
              <ThemeToggleButton />

              <Link
                href="/contact"
                className="dw-btn-primary hidden sm:inline-flex whitespace-nowrap shrink-0 px-3.5 xl:px-4 py-2 xl:py-2.5 text-[13px] xl:text-sm"
              >
                <span>Get Free Consultation</span>
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="dw-btn-secondary inline-flex lg:hidden p-2"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop 8-Service Mega Menu */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              onMouseEnter={openMega}
              onMouseLeave={scheduleCloseMega}
              className="hidden lg:block absolute left-0 right-0 top-full z-40 bg-brand-card border-b border-brand-border shadow-lg"
            >
              <div className="mx-auto max-w-7xl px-6 py-7">
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-brand-border">
                  <div>
                    <p className="text-sm font-medium text-brand-navy">
                      DIGITEE WORLD Service Catalogue
                    </p>
                    <p className="text-xs text-brand-slate mt-0.5">
                      Explore all eight core service categories and website packages.
                    </p>
                  </div>
                  <div className="flex items-center gap-5 text-sm">
                    <Link
                      href="/services/website-development"
                      onClick={() => setMegaOpen(false)}
                      className="font-medium text-brand-navy hover:text-brand-blue"
                    >
                      Website Development
                    </Link>
                    <Link
                      href="/services/meta-ads"
                      onClick={() => setMegaOpen(false)}
                      className="font-medium text-brand-navy hover:text-brand-blue"
                    >
                      Meta Ads
                    </Link>
                    <Link
                      href="/services"
                      onClick={() => setMegaOpen(false)}
                      className="inline-flex items-center gap-1 font-medium text-brand-blue hover:underline"
                    >
                      <span>All Services</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-x-6 gap-y-4">
                  {ORIGINAL_EIGHT_SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      href={service.route}
                      onClick={() => setMegaOpen(false)}
                      className="group flex items-start gap-3 rounded-md p-2.5 hover:bg-brand-ice transition-colors"
                    >
                      <span className="mt-0.5 text-brand-blue group-hover:text-brand-cyan shrink-0 transition-colors">
                        <ServiceIcon slug={service.slug} className="h-4 w-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-brand-navy group-hover:text-brand-blue">
                          {service.title}
                        </div>
                        <p className="text-xs text-brand-slate mt-0.5 line-clamp-2 leading-relaxed">
                          {service.shortDescription}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Full-Screen Accessible Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-0 z-50 flex flex-col bg-brand-white text-brand-navy overflow-y-auto lg:hidden"
          >
            <div className="flex h-16 items-center justify-between px-4 border-b border-brand-border">
              <BrandLogo showTagline={false} />
              <div className="flex items-center gap-2">
                <ThemeToggleButton />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="rounded-md border border-brand-border bg-brand-card p-2 text-brand-navy hover:bg-brand-ice"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <nav className="flex-1 px-4 py-5 space-y-1">
              {NAV_LINKS.map((item) => {
                if (item.hasMegaMenu) {
                  return (
                    <div
                      key={item.href}
                      className="border-y border-brand-border py-2 my-2"
                    >
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((v) => !v)}
                        aria-expanded={mobileServicesOpen}
                        className="flex w-full items-center justify-between py-2 text-base font-medium text-brand-navy"
                      >
                        <span>Services</span>
                        <ChevronDown
                          className={`h-5 w-5 transition-transform ${
                            mobileServicesOpen ? "rotate-180 text-brand-blue" : ""
                          }`}
                        />
                      </button>
                      {mobileServicesOpen && (
                        <div className="mt-2 space-y-1 pl-2">
                          {ORIGINAL_EIGHT_SERVICES.map((service) => (
                            <Link
                              key={service.slug}
                              href={service.route}
                              onClick={() => setMobileOpen(false)}
                              className="flex items-center gap-3 rounded-md px-2 py-2 text-sm text-brand-slate hover:bg-brand-ice hover:text-brand-navy"
                            >
                              <span className="text-brand-blue">
                                <ServiceIcon
                                  slug={service.slug}
                                  className="h-4 w-4"
                                />
                              </span>
                              <span>{service.title}</span>
                            </Link>
                          ))}
                          <Link
                            href="/services/website-development"
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-3 rounded-md px-2 py-2 text-sm text-brand-slate hover:bg-brand-ice hover:text-brand-navy"
                          >
                            <span className="text-brand-blue">
                              <ServiceIcon
                                slug="website-development"
                                className="h-4 w-4"
                              />
                            </span>
                            <span>Website Development</span>
                          </Link>
                          <Link
                            href="/services/meta-ads"
                            onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-3 rounded-md px-2 py-2 text-sm text-brand-slate hover:bg-brand-ice hover:text-brand-navy"
                          >
                            <span className="text-brand-blue">
                              <ServiceIcon slug="meta-ads" className="h-4 w-4" />
                            </span>
                            <span>Meta Ads</span>
                          </Link>
                        </div>
                      )}
                    </div>
                  );
                }

                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-md px-2 py-3 text-base font-medium ${
                      isActive ? "text-brand-blue" : "text-brand-navy"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 text-brand-slate" />
                  </Link>
                );
              })}
            </nav>

            <div className="p-4 border-t border-brand-border">
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="dw-btn-primary flex w-full px-5 py-3 text-sm"
              >
                Get Free Consultation
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
