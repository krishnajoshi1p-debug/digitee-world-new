"use client";

import React, { useState } from "react";
import {
  Bookmark,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Pause,
  Play,
  Send,
  VolumeX,
  X,
} from "lucide-react";
import { InstagramLogoIcon } from "./SocialPlatformIcons";

type SocialFilter =
  | "All"
  | "Instagram Posts"
  | "Reels"
  | "Carousels"
  | "Stories"
  | "Video Editing"
  | "AI Creatives";

interface SocialItem {
  id: string;
  handle: string;
  title: string;
  category: Exclude<SocialFilter, "All">;
  industry: string;
  aspect: "9:16" | "4:5";
  gradient: string;
  caption: string;
  hashtags: string;
  videoUrl?: string;
  scenes: string[];
}

const DEMO_ITEMS: SocialItem[] = [
  {
    id: "smm-reel-1",
    handle: "digiteeworld.studio",
    title: "Atmosphere & Craft Reel (Demo)",
    category: "Reels",
    industry: "Restaurants & Cafes",
    aspect: "9:16",
    gradient: "linear-gradient(155deg, #833AB4 0%, #E1306C 55%, #FCAF45 100%)",
    caption:
      "Warm close-up pour sequence cut to beat with kinetic captions and table-booking CTA.",
    hashtags: "#ReelsMarketing #CafeBranding #KotaCafes",
    scenes: [
      "0–3s Hook: Close-up espresso pour with bold opening caption",
      "3–9s Vibe: Evening seating & signature menu highlights",
      "9–15s CTA: Location tag & weekend table booking prompt",
    ],
  },
  {
    id: "smm-video-1",
    handle: "digiteeworld.health",
    title: "Specialist FAQ Video Edit (Demo)",
    category: "Video Editing",
    industry: "Healthcare & Clinics",
    aspect: "9:16",
    gradient: "linear-gradient(155deg, #405DE6 0%, #833AB4 50%, #E1306C 100%)",
    caption:
      "Clean doctor explainer reel with readable mobile subtitles, B-roll cutaways, and clinic contact card.",
    hashtags: "#HealthcareMarketing #VideoEditing #InstagramReels",
    scenes: [
      "0–3s Hook: Patient question title sticker on screen",
      "3–12s Clarity: Specialist guidance with crisp audio & subtitles",
      "12–16s Action: Clinic timings and appointment callout",
    ],
  },
  {
    id: "smm-ai-1",
    handle: "digiteeworld.ai",
    title: "AI-Assisted Motion Creative (Demo)",
    category: "AI Creatives",
    industry: "Solar & EV Businesses",
    aspect: "9:16",
    gradient: "linear-gradient(155deg, #FD1D1D 0%, #E1306C 52%, #833AB4 100%)",
    caption:
      "AI-assisted product motion reel designed to explain clean-energy benefits in under 15 seconds.",
    hashtags: "#AIVideoCreation #SolarIndia #DigitalGrowth",
    scenes: [
      "0–3s Visual: AI-assisted rooftop transformation frame",
      "3–10s Value: Key solar sizing & subsidy highlights",
      "10–15s Lead: Direct DM / WhatsApp consultation prompt",
    ],
  },
  {
    id: "smm-carousel-1",
    handle: "digiteeworld.design",
    title: "5-Slide Design Breakdown Carousel (Demo)",
    category: "Carousels",
    industry: "Architecture & Interiors",
    aspect: "4:5",
    gradient: "linear-gradient(135deg, #FCAF45 0%, #E1306C 60%, #833AB4 100%)",
    caption:
      "Save-worthy swipe carousel breaking down lighting, material palettes, and space planning.",
    hashtags: "#CarouselDesign #InteriorStudio #SocialStrategy",
    scenes: [
      "Slide 1: Editorial cover hook",
      "Slides 2–4: Material palette & layout breakdown",
      "Slide 5: Studio consultation CTA",
    ],
  },
  {
    id: "smm-post-1",
    handle: "digiteeworld.retail",
    title: "Brand Launch Static Post (Demo)",
    category: "Instagram Posts",
    industry: "Retail & Showrooms",
    aspect: "4:5",
    gradient: "linear-gradient(135deg, #833AB4 0%, #FD1D1D 55%, #FCAF45 100%)",
    caption:
      "Structured showroom launch post balancing product framing, clean typography, and offer clarity.",
    hashtags: "#GraphicDesign #RetailMarketing #BrandFeed",
    scenes: [
      "Focal product framing with brand-safe margins",
      "Readable headline hierarchy",
      "Store location & timing footer",
    ],
  },
  {
    id: "smm-story-1",
    handle: "digiteeworld.edu",
    title: "Interactive Admission Story Series (Demo)",
    category: "Stories",
    industry: "Education & Institutes",
    aspect: "9:16",
    gradient: "linear-gradient(155deg, #E1306C 0%, #FD1D1D 50%, #FCAF45 100%)",
    caption:
      "Sequential 9:16 Story frames using poll stickers, campus clips, and direct DM enquiry prompts.",
    hashtags: "#StoryDesign #AdmissionCampaign #KotaEducation",
    scenes: [
      "Story 1: Interactive poll sticker frame",
      "Story 2: Campus schedule & batch overview",
      "Story 3: Direct link & counselor DM sticker",
    ],
  },
];

const FILTERS: SocialFilter[] = [
  "All",
  "Instagram Posts",
  "Reels",
  "Carousels",
  "Stories",
  "Video Editing",
  "AI Creatives",
];

export function SocialMediaPortfolio() {
  const [filter, setFilter] = useState<SocialFilter>("All");
  const [activePreview, setActivePreview] = useState<SocialItem | null>(null);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});

  const items =
    filter === "All"
      ? DEMO_ITEMS
      : DEMO_ITEMS.filter((i) => i.category === filter);

  const openModal = (item: SocialItem) => {
    setActivePreview(item);
    setSceneIdx(0);
    setIsPlaying(true);
  };

  const toggleLike = (id: string) =>
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  const toggleSave = (id: string) =>
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#E1306C]">
            <InstagramLogoIcon className="h-4 w-4" />
            <span>
              Instagram-Style Feed &amp; 9:16 Video Showcase (Demo Previews)
            </span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl font-medium text-smm-ink">
            Explore posts, carousels, stories &amp; 9:16 reels
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = filter === f;
            return (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                  active
                    ? "text-white shadow-sm"
                    : "bg-smm-card border border-smm-border text-smm-ink hover:border-[#E1306C]"
                }`}
                style={
                  active
                    ? {
                        background:
                          "linear-gradient(135deg, #833AB4 0%, #E1306C 55%, #FCAF45 110%)",
                      }
                    : undefined
                }
              >
                {f}
              </button>
            );
          })}
        </div>
      </div>

      {/* Instagram Post-Style Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item) => {
          const isLiked = Boolean(likedIds[item.id]);
          const isSaved = Boolean(savedIds[item.id]);

          return (
            <article
              key={item.id}
              className="rounded-2xl border border-smm-border bg-smm-card overflow-hidden flex flex-col justify-between transition-colors"
            >
              {/* Instagram Post Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-smm-border">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div
                    className="h-8 w-8 rounded-full p-[2px] shrink-0"
                    style={{
                      background:
                        "linear-gradient(135deg, #FCAF45 0%, #FD1D1D 40%, #E1306C 70%, #833AB4 100%)",
                    }}
                  >
                    <div className="h-full w-full rounded-full bg-smm-card flex items-center justify-center text-[10px] font-bold text-[#E1306C]">
                      DW
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-smm-ink truncate">
                      {item.handle}
                    </div>
                    <div className="text-[11px] text-smm-muted truncate">
                      {item.industry} · {item.category}
                    </div>
                  </div>
                </div>
                <MoreHorizontal className="h-4 w-4 text-smm-muted shrink-0" />
              </div>

              {/* Instagram Post / 9:16 Video Media Area */}
              <div className="bg-smm-surface px-4 py-5 flex items-center justify-center">
                {item.videoUrl ? (
                  <div className="w-full max-w-[230px] aspect-[9/16] rounded-xl overflow-hidden bg-black">
                    <video
                      src={item.videoUrl}
                      controls
                      muted
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover"
                    />
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => openModal(item)}
                    aria-label={`Play ${item.title}`}
                    className={`group relative w-full ${
                      item.aspect === "9:16"
                        ? "max-w-[220px] aspect-[9/16]"
                        : "aspect-[4/5]"
                    } rounded-xl p-4 text-white flex flex-col justify-between text-left overflow-hidden shadow-md transition-transform hover:scale-[1.015]`}
                    style={{ background: item.gradient }}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="rounded-full bg-black/40 px-2.5 py-0.5 font-medium">
                        {item.category}
                      </span>
                      <span className="rounded-full bg-black/40 px-2 py-0.5 font-medium">
                        {item.aspect}
                      </span>
                    </div>

                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white/25 border border-white/50 group-hover:scale-105 transition-transform">
                      <Play className="h-6 w-6 fill-white text-white ml-0.5" />
                    </div>

                    <div className="space-y-1 bg-black/35 rounded-lg p-2.5">
                      <div className="font-editorial text-sm font-medium leading-snug">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-white/90">
                        Click to play {item.aspect} preview
                      </div>
                    </div>
                  </button>
                )}
              </div>

              {/* Instagram Action Bar + Caption */}
              <div className="px-4 py-3.5 space-y-2.5 border-t border-smm-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => toggleLike(item.id)}
                      aria-label={isLiked ? "Unlike preview" : "Like preview"}
                      className="text-smm-ink hover:opacity-75 transition-opacity"
                    >
                      <Heart
                        className={`h-5 w-5 ${
                          isLiked
                            ? "fill-[#FD1D1D] text-[#FD1D1D]"
                            : "text-smm-ink"
                        }`}
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => openModal(item)}
                      aria-label="Open reel scenes"
                      className="text-smm-ink hover:opacity-75 transition-opacity"
                    >
                      <MessageCircle className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => openModal(item)}
                      aria-label="Preview creative"
                      className="text-smm-ink hover:opacity-75 transition-opacity"
                    >
                      <Send className="h-5 w-5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleSave(item.id)}
                    aria-label={isSaved ? "Remove bookmark" : "Bookmark preview"}
                    className="text-smm-ink hover:opacity-75 transition-opacity"
                  >
                    <Bookmark
                      className={`h-5 w-5 ${
                        isSaved
                          ? "fill-[#E1306C] text-[#E1306C]"
                          : "text-smm-ink"
                      }`}
                    />
                  </button>
                </div>

                <div className="space-y-1 text-xs leading-relaxed">
                  <p className="text-smm-ink">
                    <span className="font-semibold mr-1.5">{item.handle}</span>
                    <span className="text-smm-muted">{item.caption}</span>
                  </p>
                  <p className="text-[11px] font-medium text-[#E1306C]">
                    {item.hashtags}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Accessible Click-to-Play 9:16 Reel / Storyboard Player Modal */}
      {activePreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePreview.title}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-sm rounded-2xl bg-smm-card border border-smm-border p-4 space-y-4">
            <div className="flex items-center justify-between border-b border-smm-border pb-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-smm-ink">
                <InstagramLogoIcon className="h-4 w-4" />
                <span>{activePreview.handle} · Reel Preview</span>
              </div>
              <button
                type="button"
                onClick={() => setActivePreview(null)}
                aria-label="Close preview"
                className="rounded-full p-1 text-smm-muted hover:bg-smm-surface"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className="aspect-[9/16] rounded-xl text-white p-5 flex flex-col justify-between relative overflow-hidden"
              style={{ background: activePreview.gradient }}
            >
              <div className="space-y-2">
                <div className="grid grid-cols-3 gap-1.5">
                  {activePreview.scenes.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 rounded-full ${
                        i <= sceneIdx ? "bg-white" : "bg-white/35"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold">{activePreview.category}</span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-black/35 px-2 py-0.5">
                    <VolumeX className="h-3 w-3" />
                    Muted Demo
                  </span>
                </div>
              </div>

              <div className="space-y-2 rounded-xl bg-black/45 p-4 border border-white/20">
                <div className="text-[11px] font-semibold text-[#FCAF45]">
                  Scene {sceneIdx + 1} of {activePreview.scenes.length} ·{" "}
                  {isPlaying ? "Playing" : "Paused"}
                </div>
                <p className="text-sm leading-relaxed text-white">
                  {activePreview.scenes[sceneIdx]}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-[#1C1224]"
                >
                  {isPlaying ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="h-3.5 w-3.5" />
                  )}
                  <span>{isPlaying ? "Pause" : "Play"}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setSceneIdx((i) => (i + 1) % activePreview.scenes.length)
                  }
                  className="rounded-full border border-white/60 bg-black/30 px-4 py-1.5 text-xs font-medium text-white hover:bg-black/50"
                >
                  Next Scene →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
