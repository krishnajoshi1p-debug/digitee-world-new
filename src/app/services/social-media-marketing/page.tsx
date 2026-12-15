import type { Metadata } from "next";
import Image from "next/image";
import {
  Bookmark,
  Check,
  Heart,
  MessageCircle,
  Play,
  Send,
} from "lucide-react";
import { ServiceBreadcrumbs } from "@/components/ServiceBreadcrumbs";
import { SocialMediaPortfolio } from "@/components/services/SocialMediaPortfolio";
import { LeadCaptureForm } from "@/components/LeadCaptureForm";
import { ServiceDetailFramework } from "@/components/services/ServiceDetailFramework";
import { ORIGINAL_EIGHT_SERVICES } from "@/lib/data";
import {
  FacebookLogoIcon,
  InstagramLogoIcon,
  LinkedInLogoIcon,
  MetaLogoIcon,
  YouTubeLogoIcon,
} from "@/components/services/SocialPlatformIcons";

export const metadata: Metadata = {
  title: "Social Media Marketing Agency in Kota",
  description:
    "Turn scrolls into customers. Instagram, Facebook, LinkedIn, YouTube marketing, Reels production, video editing, carousels, and content calendars by DIGITEE WORLD.",
  alternates: { canonical: "/services/social-media-marketing" },
};

const SMM_DETAILED_SERVICES = [
  "Instagram Management",
  "Facebook Page Management",
  "Social Media Strategy",
  "Graphic Designing",
  "Instagram Posts",
  "Carousel Designs",
  "Reel Production",
  "Professional Video Editing",
  "Story Designing",
  "Content Calendars",
  "Caption Writing",
  "Hashtag and Keyword Research",
  "Social Media Optimization",
  "AI Video Creation",
  "Monthly Performance Reports",
];

const SOCIAL_CHANNELS = [
  { name: "Instagram", role: "Reels, Posts & Stories", Icon: InstagramLogoIcon },
  { name: "Facebook", role: "Pages & Local Reach", Icon: FacebookLogoIcon },
  { name: "Meta Suite", role: "Cross-App Ecosystem", Icon: MetaLogoIcon },
  { name: "YouTube", role: "Shorts & Brand Video", Icon: YouTubeLogoIcon },
  { name: "LinkedIn", role: "B2B & Founder Presence", Icon: LinkedInLogoIcon },
];

const STORY_HIGHLIGHTS = [
  "Reels",
  "Posts",
  "Carousels",
  "Stories",
  "Video Edit",
  "AI Reels",
];

export default function SocialMediaMarketingPage() {
  const originalSmm = ORIGINAL_EIGHT_SERVICES.find(
    (s) => s.slug === "social-media-marketing"
  );

  return (
    <div className="bg-smm-bg text-smm-ink transition-colors duration-200">
      {/* INSTAGRAM-INSPIRED ACCENT BAR */}
      <div
        className="h-1.5 w-full"
        style={{
          background:
            "linear-gradient(90deg, #833AB4 0%, #E1306C 40%, #FD1D1D 70%, #FCAF45 100%)",
        }}
      />

      {/* HERO SECTION */}
      <section className="bg-smm-bg border-b border-smm-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <ServiceBreadcrumbs
            items={[
              { label: "Services", href: "/services" },
              { label: "Social Media Marketing" },
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-smm-border bg-smm-surface px-3.5 py-1.5 text-xs font-semibold text-[#E1306C]">
                <InstagramLogoIcon className="h-4 w-4" />
                <span>Instagram, Facebook &amp; Meta Social Marketing</span>
              </div>

              <h1 className="font-editorial text-4xl sm:text-5xl font-medium text-smm-ink leading-tight">
                Turn Scrolls Into{" "}
                <span className="text-[#E1306C]">Customers.</span>
              </h1>

              <p className="text-base sm:text-lg text-smm-muted leading-relaxed">
                Consistent social presence builds familiarity before a buyer
                ever calls or visits. We plan content calendars, design
                Instagram posts and carousels, edit vertical 9:16 reels, and
                manage your presence across Instagram, Facebook, Meta, YouTube,
                and LinkedIn.
              </p>

              <div className="flex flex-wrap gap-4 pt-1">
                <a
                  href="#social-portfolio"
                  className="dw-btn-smm rounded-full px-6 py-3 text-sm font-semibold text-white shadow-sm"
                  style={{
                    background:
                      "linear-gradient(135deg, #833AB4 0%, #E1306C 55%, #FD1D1D 85%, #FCAF45 120%)",
                  }}
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Explore Reels &amp; Feed Layout</span>
                </a>
                <a
                  href="#social-enquiry"
                  className="dw-btn-smm rounded-full border border-smm-border bg-smm-card px-6 py-3 text-sm font-medium text-smm-ink hover:border-[#E1306C]"
                >
                  Plan Your Content Calendar
                </a>
              </div>

              {/* Meta & Social Channel Strip */}
              <div className="pt-4 border-t border-smm-border space-y-3">
                <p className="text-xs font-medium text-smm-muted">
                  Platforms &amp; Meta family ecosystems we manage for clients:
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {SOCIAL_CHANNELS.map(({ name, role, Icon }) => (
                    <div
                      key={name}
                      className="inline-flex items-center gap-2 rounded-xl border border-smm-border bg-smm-card px-3 py-2"
                    >
                      <Icon className="h-5 w-5 shrink-0" />
                      <div className="leading-tight">
                        <div className="text-xs font-semibold text-smm-ink">
                          {name}
                        </div>
                        <div className="text-[10px] text-smm-muted">{role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Instagram Profile, Story Rings & Post/Reel Preview Mockup */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-smm-border bg-smm-card p-4 sm:p-5 space-y-4">
                <div className="flex items-center justify-between border-b border-smm-border pb-3">
                  <div className="flex items-center gap-2">
                    <InstagramLogoIcon className="h-5 w-5" />
                    <span className="text-sm font-semibold text-smm-ink">
                      digiteeworld.social
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#E1306C] font-medium">
                    <MetaLogoIcon className="h-4 w-4" />
                    <span>Meta Business Workflow</span>
                  </div>
                </div>

                {/* Story Highlight Rings */}
                <div className="flex items-center justify-between gap-2 overflow-x-auto pb-1">
                  {STORY_HIGHLIGHTS.map((label) => (
                    <div
                      key={label}
                      className="flex flex-col items-center gap-1 shrink-0"
                    >
                      <div
                        className="h-12 w-12 rounded-full p-[2px]"
                        style={{
                          background:
                            "linear-gradient(135deg, #FCAF45 0%, #FD1D1D 40%, #E1306C 70%, #833AB4 100%)",
                        }}
                      >
                        <div className="h-full w-full rounded-full bg-smm-surface border-2 border-smm-card flex items-center justify-center text-[10px] font-semibold text-[#E1306C]">
                          {label.slice(0, 2)}
                        </div>
                      </div>
                      <span className="text-[10px] text-smm-muted font-medium">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Split Feed: Instagram Post Card + 9:16 Reel Preview */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
                  <div className="sm:col-span-7 rounded-2xl border border-smm-border bg-smm-surface p-3.5 flex flex-col justify-between gap-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-smm-ink">
                        @yourbrand
                      </span>
                      <span className="text-[11px] text-[#E1306C] font-medium">
                        Instagram Post
                      </span>
                    </div>
                    <div
                      className="h-36 rounded-xl p-4 text-white flex flex-col justify-end"
                      style={{
                        background:
                          "linear-gradient(135deg, #833AB4 0%, #E1306C 55%, #FCAF45 100%)",
                      }}
                    >
                      <div className="text-[11px] uppercase tracking-wider text-white/90">
                        Brand Carousel · 1/5
                      </div>
                      <div className="font-editorial text-lg font-medium leading-snug">
                        Visual storytelling built for saves &amp; enquiries
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-smm-ink">
                      <div className="flex items-center gap-3">
                        <Heart className="h-4 w-4 fill-[#FD1D1D] text-[#FD1D1D]" />
                        <MessageCircle className="h-4 w-4" />
                        <Send className="h-4 w-4" />
                      </div>
                      <Bookmark className="h-4 w-4 text-[#E1306C]" />
                    </div>
                  </div>

                  <div
                    className="sm:col-span-5 rounded-2xl p-4 text-white flex flex-col justify-between min-h-[210px]"
                    style={{
                      background:
                        "linear-gradient(160deg, #833AB4 0%, #E1306C 52%, #FD1D1D 85%, #FCAF45 115%)",
                    }}
                  >
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="rounded-full bg-black/30 px-2 py-0.5">
                        9:16 REEL
                      </span>
                      <span>Video</span>
                    </div>
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-white/25 border border-white/50">
                      <Play className="h-5 w-5 fill-white ml-0.5" />
                    </div>
                    <div className="text-xs font-medium leading-snug">
                      Short-form vertical video production &amp; edits
                    </div>
                  </div>
                </div>

                <p className="text-[11px] text-smm-muted">
                  Independent social media agency — platform marks represent
                  channels we manage for client businesses.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* COMPLETE INVENTORY */}
      <section className="bg-smm-surface border-b border-smm-border py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-editorial text-3xl font-medium text-smm-ink">
              Content &amp; channel management deliverables
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SMM_DETAILED_SERVICES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-smm-border bg-smm-card px-4 py-3 text-sm text-smm-ink"
                >
                  <Check className="h-4 w-4 shrink-0 text-[#E1306C] mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-smm-border">
              <Image
                src="/images/service-social-reels.jpg"
                alt="Social media studio camera and smartphone capturing 9:16 product reels"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>

            <div className="rounded-2xl border border-smm-border bg-smm-card p-6 space-y-4">
              <div className="flex items-center gap-2">
                <MetaLogoIcon className="h-5 w-5" />
                <h2 className="font-editorial text-2xl font-medium text-smm-ink">
                  Multi-platform coverage
                </h2>
              </div>
              <p className="text-sm text-smm-muted leading-relaxed">
                Preserving our complete Social Media Marketing scope across
                Instagram, Facebook, LinkedIn, and YouTube:
              </p>
              <ul className="space-y-2.5">
                {originalSmm?.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-center gap-2.5 text-sm text-smm-ink"
                  >
                    <Check className="h-4 w-4 shrink-0 text-[#E1306C]" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* INSTAGRAM-POST PORTFOLIO & 9:16 VIDEO PREVIEWS */}
      <section
        id="social-portfolio"
        className="scroll-mt-24 bg-smm-bg border-b border-smm-border py-14 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SocialMediaPortfolio />
        </div>
      </section>

      <ServiceDetailFramework slug="social-media-marketing" surface="white" />

      {/* ENQUIRY */}
      <section
        id="social-enquiry"
        className="scroll-mt-24 bg-smm-surface py-14 lg:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#E1306C]">
              <InstagramLogoIcon className="h-4 w-4" />
              <span>Social Strategy Consultation</span>
            </div>
            <h2 className="font-editorial text-3xl font-medium text-smm-ink">
              Build a consistent social presence for your business.
            </h2>
            <p className="text-sm text-smm-muted leading-relaxed">
              Share your target audience, Instagram/Facebook handles, and video
              needs, and we will outline an editorial and reel production plan.
            </p>
          </div>
          <div className="lg:col-span-7">
            <LeadCaptureForm
              defaultService="Social Media Marketing"
              sourcePage="/services/social-media-marketing"
              title="Social Media Enquiry Form"
              subtitle="Tell us which platforms and content formats you need."
              submitLabel="Request Content Plan"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
