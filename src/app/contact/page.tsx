import React, { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { Clock, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { ServiceBreadcrumbs } from "@/components/ServiceBreadcrumbs";
import { ContactFormWrapper } from "@/components/ContactFormWrapper";
import { SplitTextHeading } from "@/components/SplitTextHeading";
import { WhatsAppAction } from "@/components/WhatsAppAction";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact DIGITEE WORLD & Free Consultation",
  description:
    "Contact DIGITEE WORLD in Kota & Indore (+91 72979 88805, info@digiteeworld.com) to request a free digital marketing or website consultation.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="bg-brand-white">
      <section className="border-b border-brand-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <ServiceBreadcrumbs items={[{ label: "Contact" }]} />
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-medium text-brand-blue">
              Contact &amp; Consultation
            </p>
            <SplitTextHeading
              as="h1"
              splitBy="words"
              trigger="mount"
              text="Start a conversation about your digital growth."
              className="font-editorial text-4xl sm:text-5xl font-medium text-brand-navy leading-tight"
            />
            <p className="text-base text-brand-slate leading-relaxed">
              Reach out to our Kota Head Office or Indore Corporate Office for
              website scoping, Google Business Profile audits, social media
              management, advertising strategy, branding, or AI enquiry
              workflows.
            </p>
          </div>
        </div>
      </section>

      <section id="enquiry-form" className="scroll-mt-24 bg-brand-ice py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-brand-border">
              <Image
                src="/images/hero-studio.jpg"
                alt="DIGITEE WORLD workspace in Kota, Rajasthan"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-[center_30%]"
              />
            </div>

            <div className="rounded-lg border border-brand-border bg-brand-card p-6 space-y-5">
              <h2 className="font-editorial text-2xl font-medium text-brand-navy">
                Office &amp; Direct Contact
              </h2>

              <div className="space-y-4">
                {SITE_CONFIG.offices.map((office) => (
                  <div
                    key={office.label}
                    className="rounded-md border border-brand-border bg-brand-ice p-4 space-y-1.5 text-sm"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-brand-navy">
                        {office.label}
                      </span>
                      <a
                        href={office.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-brand-blue hover:underline"
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        <span>View Map</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                    <p className="text-xs text-brand-slate">{office.address}</p>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-xs">
                      <a
                        href={`tel:${office.phone.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-1.5 text-brand-navy hover:text-brand-blue"
                      >
                        <Phone className="h-3.5 w-3.5 text-brand-blue" />
                        {office.phone}
                      </a>
                      <a
                        href={`mailto:${office.email}`}
                        className="inline-flex items-center gap-1.5 text-brand-navy hover:text-brand-blue"
                      >
                        <Mail className="h-3.5 w-3.5 text-brand-blue" />
                        {office.email}
                      </a>
                    </div>
                  </div>
                ))}

                <div className="flex items-center gap-2.5 text-sm text-brand-slate pt-1">
                  <Clock className="h-4 w-4 text-brand-blue shrink-0" />
                  <span>Working Hours: {SITE_CONFIG.workingHours}</span>
                </div>
              </div>

              <div className="pt-1">
                <WhatsAppAction label={`WhatsApp: ${SITE_CONFIG.phoneDisplay}`} />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="rounded-lg border border-brand-border bg-brand-card p-8 text-sm text-brand-slate">
                  Loading consultation form...
                </div>
              }
            >
              <ContactFormWrapper />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}
