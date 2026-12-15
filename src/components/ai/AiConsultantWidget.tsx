"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  MessageSquare,
  Send,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/site-config";

interface ChatMessage {
  id: string;
  sender: "assistant" | "user";
  text: string;
  recommendedRoute?: { label: string; href: string };
}

const SUGGESTED_QUESTIONS = [
  "Difference between Basic, Professional, and E-commerce websites?",
  "How does Google Business Profile improve local discovery in Kota?",
  "What is the difference between Social Media Marketing and Meta Ads?",
  "Do you share fixed pricing packages online?",
  "How do Search Ads differ from Google Shopping Ads?",
];

function getMockConsultantReply(query: string): {
  text: string;
  recommendedRoute?: { label: string; href: string };
} {
  const q = query.toLowerCase();

  if (q.includes("basic") || q.includes("professional") || q.includes("e-commerce") || q.includes("ecommerce") || q.includes("website")) {
    return {
      text: "Basic Website covers up to 5 responsive, SEO-ready pages with WhatsApp/call actions, Google Map embed, SSL, and 1 month support. Professional Website expands to up to 15 pages with dynamic/blog modules, speed tuning, Google Analytics & Search Console, and 3 months support. E-commerce adds unlimited products, payment gateway, cart/checkout, inventory/coupons, and an admin dashboard.",
      recommendedRoute: {
        label: "Compare All Website Packages",
        href: "/packages",
      },
    };
  }

  if (q.includes("gbp") || q.includes("google business") || q.includes("map") || q.includes("local") || q.includes("kota")) {
    return {
      text: "Our Google Business Profile promotion covers profile optimization, Google Maps visibility setup, local SEO keywords, NAP consistency, backlinks, local citations, weekly GMB posts, photo/video tuning, review management, competitor analysis, and monthly reporting. We never promise guaranteed #1 rankings or fixed review counts.",
      recommendedRoute: {
        label: "Explore Google Business Profile",
        href: "/services/google-business-profile",
      },
    };
  }

  if (q.includes("social") || q.includes("meta") || q.includes("instagram") || q.includes("facebook") || q.includes("reel")) {
    return {
      text: "Social Media Marketing builds organic content calendars, graphics, vertical reels, carousels, YouTube & LinkedIn presence. Meta Ads focuses on paid Facebook & Instagram campaigns, boosting, audience research, retargeting, and conversion tracking with budget control kept in your own Business Manager.",
      recommendedRoute: {
        label: "Explore Social Media Marketing",
        href: "/services/social-media-marketing",
      },
    };
  }

  if (q.includes("shopping") || q.includes("merchant") || q.includes("search ads") || q.includes("google ads")) {
    return {
      text: "Google Search Ads focus on high-intent text queries and YouTube visibility using negative keywords and landing-page conversion tracking. Google Shopping Ads specifically handle Google Merchant Center setup, XML product feeds, SKU titles/images, and e-commerce Shopping campaigns.",
      recommendedRoute: {
        label: "Explore Google Shopping Ads",
        href: "/services/google-shopping-ads",
      },
    };
  }

  if (q.includes("price") || q.includes("cost") || q.includes("charge") || q.includes("budget") || q.includes("quote")) {
    return {
      text: "DIGITEE WORLD does not publish invented or rigid generic rates because every project's scope, page count, creatives, and ad spend vary. Custom quotations are prepared after reviewing your requirements in our consultation call.",
      recommendedRoute: {
        label: "Request Custom Consultation",
        href: "/contact",
      },
    };
  }

  return {
    text: "Thanks for sharing that! Based on approved DIGITEE WORLD capabilities, our team combines Google Business Profile optimization, custom websites (Basic / Professional / E-commerce), Social Media & Video Production, Google/Meta/Shopping Ads, and Branding/NFC assets. Share your goal in the Requirement Summary panel on the right or connect with a human strategist directly.",
    recommendedRoute: {
      label: "View Complete Service Catalogue",
      href: "/services",
    },
  };
}

const GOAL_RECOMMENDATIONS: Record<
  string,
  { service: string; inclusions: string[]; route: string }
> = {
  "local-visibility": {
    service: "Google Business Profile Promotion + Basic Website",
    inclusions: [
      "GMB Optimization, NAP consistency & weekly posts",
      "Local citations, competitor analysis & review replies",
      "Up to 5-page mobile website with Google Map & WhatsApp",
    ],
    route: "/services/google-business-profile",
  },
  "website-growth": {
    service: "Professional Website + Local SEO Setup",
    inclusions: [
      "Up to 15 pages with blog & dynamic content support",
      "Google Analytics, Search Console & speed optimization",
      "3 months free post-launch support",
    ],
    route: "/services/website-development",
  },
  "ecommerce-sales": {
    service: "E-commerce Website + Google Shopping Ads + Meta Ads",
    inclusions: [
      "Unlimited products, payment gateway & coupon checkout",
      "Google Merchant Center & product feed optimization",
      "Retargeting & ROI-focused conversion tracking",
    ],
    route: "/services/google-shopping-ads",
  },
  "brand-social": {
    service: "Branding + Social Media Marketing + Meta Ads",
    inclusions: [
      "Logo design, NFC/Digital business cards & print brochures",
      "Instagram Reels, carousels, LinkedIn & YouTube content",
      "Targeted Facebook & Instagram ad campaigns",
    ],
    route: "/services/social-media-marketing",
  },
};

export function AiConsultantWidget() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-1",
      sender: "assistant",
      text: "Welcome to the DIGITEE WORLD Demo Service Consultant. Ask about Website tiers, Google Business Profile, Social Media vs. Meta Ads, Google Shopping Ads, or how we structure custom quotes. (Mock demo adapter active — live AI API integration pending.)",
    },
  ]);
  const [input, setInput] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [industry, setIndustry] = useState("Healthcare / Clinic");
  const [goalKey, setGoalKey] = useState<keyof typeof GOAL_RECOMMENDATIONS>("local-visibility");
  const [handoffTriggered, setHandoffTriggered] = useState(false);
  const msgSeqRef = useRef(10);

  const rec = GOAL_RECOMMENDATIONS[goalKey];

  const handleSend = (textToSend?: string) => {
    const clean = (textToSend ?? input).trim();
    if (!clean) return;

    msgSeqRef.current += 2;
    const seq = msgSeqRef.current;

    const userMsg: ChatMessage = {
      id: `u-${seq}`,
      sender: "user",
      text: clean,
    };
    const reply = getMockConsultantReply(clean);
    const botMsg: ChatMessage = {
      id: `a-${seq + 1}`,
      sender: "assistant",
      text: reply.text,
      recommendedRoute: reply.recommendedRoute,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    if (!textToSend) setInput("");
  };

  const whatsappPrefill = buildWhatsAppUrl(
    `Hi Digitee World, I used the Demo Service Consultant. Business: ${businessName || "Not specified"}, Industry: ${industry}, Recommended Fit: ${rec.service}. Please connect me for a custom consultation.`
  );

  return (
    <div className="space-y-6">
      {/* Honest Demo Banner */}
      <div className="rounded-lg border border-brand-border bg-brand-card px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 text-xs sm:text-sm text-brand-navy">
          <Bot className="h-4 w-4 text-brand-cyan shrink-0" />
          <span className="font-medium">
            Demo AI Service Consultant (Sample Knowledge Adapter · Live AI API Integration Pending)
          </span>
        </div>
        <span className="text-xs text-brand-slate">
          Answers strictly use approved DIGITEE WORLD service scope
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Chat Panel */}
        <div className="lg:col-span-7 rounded-lg border border-brand-border bg-brand-card flex flex-col overflow-hidden">
          <div className="border-b border-brand-border px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <MessageSquare className="h-4 w-4 text-brand-blue" />
              <h3 className="font-editorial text-lg font-medium text-brand-navy">
                Ask Our Demo Service Advisor
              </h3>
            </div>
            <span className="text-[11px] font-medium text-brand-blue">
              Sample Mode
            </span>
          </div>

          {/* Suggested Prompts */}
          <div className="border-b border-brand-border bg-brand-ice px-5 py-3 space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-wide text-brand-slate">
              Suggested Questions
            </div>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_QUESTIONS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  className="rounded border border-brand-border bg-brand-card px-2.5 py-1.5 text-left text-xs text-brand-navy hover:border-brand-blue hover:text-brand-ink-blue transition-colors cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Messages */}
          <div className="p-5 space-y-4 max-h-[380px] overflow-y-auto">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[88%] rounded-lg px-4 py-3 text-sm leading-relaxed space-y-2 ${
                    msg.sender === "user"
                      ? "bg-brand-blue text-white"
                      : "border border-brand-border bg-brand-ice text-brand-navy"
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.recommendedRoute ? (
                    <Link
                      href={msg.recommendedRoute.href}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-ink-blue hover:underline"
                    >
                      <span>{msg.recommendedRoute.label}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  ) : null}
                </div>
              </div>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="border-t border-brand-border p-4 flex items-center gap-2.5"
          >
            <label htmlFor="ai-consultant-input" className="sr-only">
              Ask a question about DIGITEE WORLD services
            </label>
            <input
              id="ai-consultant-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Websites, GMB, Meta Ads, Shopping Ads, or Quotes..."
              className="flex-1 rounded-md border border-brand-border bg-brand-white px-3.5 py-2.5 text-sm text-brand-navy placeholder:text-brand-slate/70 focus:border-brand-blue focus:ring-1 focus:ring-brand-blue focus:outline-none"
            />
            <button
              type="submit"
              className="dw-btn-primary px-4 py-2.5 text-sm shrink-0"
            >
              <Send className="h-4 w-4" />
              <span>Ask</span>
            </button>
          </form>
        </div>

        {/* Right: Requirement Intake + Recommendation + Handoff */}
        <div className="lg:col-span-5 rounded-lg border border-brand-border bg-brand-card p-6 space-y-5">
          <div className="flex items-center gap-2 text-brand-blue">
            <Sparkles className="h-4 w-4 shrink-0" />
            <span className="text-xs font-semibold uppercase tracking-wide">
              Requirement Matching (Demo)
            </span>
          </div>

          <h3 className="font-editorial text-2xl font-medium text-brand-navy">
            Find your recommended service mix
          </h3>

          <div className="space-y-3">
            <div className="space-y-1">
              <label
                htmlFor="consultant-business"
                className="text-xs font-medium text-brand-navy"
              >
                Business / Clinic / Brand Name
              </label>
              <input
                id="consultant-business"
                type="text"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. Kota Dental Care"
                className="w-full rounded-md border border-brand-border bg-brand-white px-3 py-2 text-sm text-brand-navy focus:border-brand-blue focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="consultant-industry"
                className="text-xs font-medium text-brand-navy"
              >
                Industry Category
              </label>
              <select
                id="consultant-industry"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                className="w-full rounded-md border border-brand-border bg-brand-white px-3 py-2 text-sm text-brand-navy focus:border-brand-blue focus:outline-none"
              >
                <option>Healthcare / Clinic</option>
                <option>Education / Institute</option>
                <option>Real Estate / Architecture</option>
                <option>Restaurants / Cafes / Hotels</option>
                <option>Jewellery / Furniture / Retail</option>
                <option>Manufacturing / Solar / EV</option>
                <option>Local Service Business</option>
              </select>
            </div>

            <div className="space-y-1">
              <label
                htmlFor="consultant-goal"
                className="text-xs font-medium text-brand-navy"
              >
                Primary Business Goal
              </label>
              <select
                id="consultant-goal"
                value={goalKey}
                onChange={(e) =>
                  setGoalKey(e.target.value as keyof typeof GOAL_RECOMMENDATIONS)
                }
                className="w-full rounded-md border border-brand-border bg-brand-white px-3 py-2 text-sm text-brand-navy focus:border-brand-blue focus:outline-none"
              >
                <option value="local-visibility">
                  Improve Local Maps &amp; Near-Me Visibility
                </option>
                <option value="website-growth">
                  Build / Upgrade Business Website &amp; SEO
                </option>
                <option value="ecommerce-sales">
                  Launch E-commerce Store &amp; Shopping Ads
                </option>
                <option value="brand-social">
                  Brand Identity, Reels &amp; Paid Social Ads
                </option>
              </select>
            </div>
          </div>

          {/* Recommendation Box */}
          <div className="rounded-md border border-brand-border bg-brand-ice p-4 space-y-2.5">
            <div className="text-xs font-semibold text-brand-blue">
              Recommended Scope ({industry})
            </div>
            <div className="font-editorial text-lg font-medium text-brand-navy">
              {rec.service}
            </div>
            <ul className="space-y-1.5 text-xs text-brand-slate">
              {rec.inclusions.map((inc) => (
                <li key={inc} className="flex items-start gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-brand-blue shrink-0 mt-0.5" />
                  <span>{inc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Human Handoff */}
          <div className="space-y-2.5 pt-1">
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => setHandoffTriggered(true)}
                className="dw-btn-primary px-4 py-2.5 text-xs flex-1"
              >
                <UserCheck className="h-4 w-4" />
                <span>Request Human Handoff</span>
              </button>
              <a
                href={whatsappPrefill}
                target="_blank"
                rel="noopener noreferrer"
                className="dw-btn-secondary px-4 py-2.5 text-xs flex-1"
              >
                <span>Share via WhatsApp</span>
                <ArrowRight className="dw-btn-arrow h-3.5 w-3.5" />
              </a>
            </div>

            {handoffTriggered ? (
              <div className="rounded-md border border-brand-border bg-brand-ice p-3 text-xs text-brand-navy space-y-1">
                <div className="font-semibold">
                  Handoff Summary Prepared (Demo UI)
                </div>
                <p className="text-brand-slate">
                  Please submit the Consultation Form below so our Kota &amp; Indore
                  team receives your complete brief.
                </p>
                <a
                  href="#ai-enquiry"
                  className="inline-flex items-center gap-1 font-semibold text-brand-ink-blue hover:underline"
                >
                  Jump to Enquiry Form ↓
                </a>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
