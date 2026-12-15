interface ServiceCategory {
  slug: string;
  route: string;
  title: string;
  shortDescription: string;
  categoryGroup: "core" | "package" | "specialist";
  imagePath: string;
  imageAlt: string;
  features: string[];
}

/**
 * Complete Original Service Inventory (Section 11 Source of Truth)
 * Preserves all 8 original service categories without omitting or silently merging items.
 */
export const ORIGINAL_EIGHT_SERVICES: ServiceCategory[] = [
  {
    slug: "basic-website",
    route: "/packages#basic-website",
    title: "Basic Website",
    shortDescription:
      "Clean, mobile-responsive up to 5-page starter website for local businesses.",
    categoryGroup: "package",
    imagePath: "/images/service-web-dev.jpg",
    imageAlt: "Clean responsive business website displayed on desktop and mobile devices",
    features: [
      "Up to 5 Pages",
      "Mobile Responsive Design",
      "SEO Friendly Structure",
      "WhatsApp & Call Button",
      "Contact Form",
      "Google Map Integration",
      "SSL Security",
      "Social Media Integration",
      "1 Month Free Support",
    ],
  },
  {
    slug: "professional-website",
    route: "/packages#professional-website",
    title: "Professional Website",
    shortDescription:
      "Up to 15 pages with custom UI/UX, dynamic blog pages, analytics, and lead forms.",
    categoryGroup: "package",
    imagePath: "/images/agency-studio.jpg",
    imageAlt: "Agency workspace showing website analytics and strategy wireframe sketches",
    features: [
      "Up to 15 Pages",
      "Premium UI/UX Design",
      "Advanced SEO Setup",
      "Blog & Dynamic Pages",
      "Speed Optimization",
      "Lead Generation Forms",
      "Google Analytics & Search Console",
      "SSL Security",
      "WhatsApp Integration",
      "3 Months Free Support",
    ],
  },
  {
    slug: "ecommerce-website",
    route: "/packages#ecommerce-website",
    title: "E-commerce Website",
    shortDescription:
      "Scalable online storefront with unlimited products, payments, cart, and admin panel.",
    categoryGroup: "package",
    imagePath: "/images/service-ads-ecommerce.jpg",
    imageAlt: "E-commerce product storefront and packaged retail items on studio desk",
    features: [
      "Unlimited Products",
      "Secure Payment Gateway",
      "Shopping Cart & Checkout",
      "Order & Inventory Management",
      "Customer Login Panel",
      "Coupon & Discount System",
      "Product SEO Optimization",
      "WhatsApp Order Support",
      "Mobile Responsive Design",
      "Admin Dashboard",
    ],
  },
  {
    slug: "social-media-marketing",
    route: "/services/social-media-marketing",
    title: "Social Media Marketing",
    shortDescription:
      "Instagram, Facebook, LinkedIn, YouTube, Reels, content calendars, and video marketing.",
    categoryGroup: "core",
    imagePath: "/images/service-social-reels.jpg",
    imageAlt: "Creative studio camera and smartphone capturing 9:16 vertical social reels",
    features: [
      "Instagram Marketing",
      "Facebook Marketing",
      "LinkedIn Marketing",
      "YouTube Marketing",
      "Content Strategy",
      "Creative Designing",
      "Video Marketing",
      "Reels Marketing",
      "Influencer Marketing",
    ],
  },
  {
    slug: "branding",
    route: "/services/branding",
    title: "Branding",
    shortDescription:
      "Logo design, digital & NFC business cards, brochures, corporate identity, and strategy.",
    categoryGroup: "core",
    imagePath: "/images/service-branding-nfc.jpg",
    imageAlt: "Luxury corporate branding stationery with NFC card, business cards, and brochure",
    features: [
      "Logo Design",
      "Digital Business Card",
      "NFC Business Card",
      "Brochure Design",
      "Social Media Creatives",
      "Banner Design",
      "Corporate Identity",
      "Brand Strategy",
      "WhatsApp Marketing",
    ],
  },
  {
    slug: "google-ads-meta",
    route: "/services/google-ads",
    title: "Google Ads + Meta",
    shortDescription:
      "Search Ads, Instagram Boosting, Shopping Ads, Facebook Campaigns, YouTube, and ROI focus.",
    categoryGroup: "core",
    imagePath: "/images/service-ads-ecommerce.jpg",
    imageAlt: "Digital advertising campaign growth charts and product grid on studio laptop",
    features: [
      "Search Ads",
      "Instagram Boosting",
      "Shopping Ads",
      "Facebook Campaign",
      "YouTube Ads",
      "Meta Ads",
      "Social Media Optimization",
      "ROI Optimization",
    ],
  },
  {
    slug: "google-shopping-ads",
    route: "/services/google-shopping-ads",
    title: "Google Shopping Ads",
    shortDescription:
      "Merchant Center setup, product feed optimization, Shopping campaigns, and conversion tracking.",
    categoryGroup: "specialist",
    imagePath: "/images/service-ads-ecommerce.jpg",
    imageAlt: "Online product catalog and Google Shopping campaign workspace",
    features: [
      "Google Merchant Center Setup",
      "Product Feed Optimization",
      "Product Listing on Google",
      "Shopping Ads Campaign Setup",
      "Product Title & Image Optimization",
      "Conversion Tracking Setup",
      "Campaign Optimization",
      "ROI & Sales Focused Strategy",
      "Monthly Performance Report",
      "Dedicated Support",
    ],
  },
  {
    slug: "google-business-profile",
    route: "/services/google-business-profile",
    title: "Google Business Profile (GMB) Promotion",
    shortDescription:
      "Profile optimization, Google Maps visibility, local SEO, citations, reviews, and reporting.",
    categoryGroup: "core",
    imagePath: "/images/service-gbp-overview.jpg",
    imageAlt:
      "Laptop and smartphone displaying Google Business Profile listing, Maps location pin, and optimization checklist",
    features: [
      "Google Business Profile Optimization",
      "Google Maps Ranking",
      "Local SEO & Keyword Optimization",
      "NAP (Name, Address & Phone) Setup",
      "High Quality Backlinks",
      "Local Citation Building",
      "Weekly GMB Posts & Updates",
      "Photo & Video Optimization",
      "Review Management & Replies",
      "Products & Services Optimization",
      "Competitor Analysis",
      "Monthly Performance Report",
    ],
  },
];

export const PRIMARY_SERVICE_PILLARS = [
  {
    slug: "google-business-profile",
    route: "/services/google-business-profile",
    title: "Google Business Profile",
    summary:
      "Local search positioning, category & NAP consistency, review workflows, and Maps visibility.",
    imagePath: "/images/service-gbp-overview.jpg",
    imageAlt:
      "Google Business Profile laptop and mobile preview with Maps pin and profile checklist",
  },
  {
    slug: "website-development",
    route: "/services/website-development",
    title: "Website Development",
    summary:
      "Custom corporate, healthcare, educational, real estate, e-commerce, and AI-integrated web experiences.",
    imagePath: "/images/service-web-dev.jpg",
    imageAlt: "Desktop monitor and mobile phone displaying corporate website design",
  },
  {
    slug: "social-media-marketing",
    route: "/services/social-media-marketing",
    title: "Social Media Marketing",
    summary:
      "Instagram, Facebook, LinkedIn, and YouTube storytelling with reels, carousels, and content calendars.",
    imagePath: "/images/service-social-reels.jpg",
    imageAlt: "Social media camera and smartphone capturing 9:16 vertical product reels",
  },
  {
    slug: "meta-ads",
    route: "/services/meta-ads",
    title: "Meta Ads",
    summary:
      "Structured Instagram and Facebook paid acquisition, creative testing, and lead conversion tracking.",
    imagePath: "/images/agency-studio.jpg",
    imageAlt: "Digital marketing desk with analytics dashboard and strategy notebook",
  },
  {
    slug: "google-ads",
    route: "/services/google-ads",
    title: "Google Ads",
    summary:
      "High-intent Search, YouTube, and campaign management engineered for relevant enquiries.",
    imagePath: "/images/service-ads-ecommerce.jpg",
    imageAlt: "Performance marketing workstation displaying search and growth charts",
  },
  {
    slug: "branding",
    route: "/services/branding",
    title: "Branding",
    summary:
      "Logo design, digital & NFC business cards, brochures, corporate identity, and brand strategy.",
    imagePath: "/images/service-branding-nfc.jpg",
    imageAlt: "Corporate identity stationery featuring NFC card, business cards, and brochure",
  },
];

export const ORIGINAL_POSITIONING_POINTS = [
  {
    title: "Result Driven",
    description: "We focus on real results that grow your business.",
  },
  {
    title: "Custom Strategies",
    description: "Tailored strategies for maximum impact.",
  },
  {
    title: "Dedicated Support",
    description: "We're with you every step of your journey.",
  },
  {
    title: "Affordable Packages",
    description: "Premium services at budget-friendly prices.",
  },
];

export const ORIGINAL_PROMOTIONAL_STATEMENT =
  "MORE VISIBILITY • MORE ENGAGEMENT • MORE SALES.";

export interface PortfolioProject {
  slug: string;
  title: string;
  clientType?: string;
  label: string;
  industry: string;
  category:
    | "Website Development"
    | "E-commerce"
    | "Social Media Marketing"
    | "Branding"
    | "Google Business Profile"
    | "Digital Advertising"
    | "Creative Design"
    | "Video Production";
  serviceRoute: string;
  summary: string;
  background: string;
  requirements: string;
  objectives: string;
  strategy: string;
  deliverables: string[];
  previewType: "website" | "social" | "gbp" | "branding" | "ads" | "ai";
  imagePath: string;
  imageAlt: string;
  isDemo: boolean;
}

/**
 * Demonstration showcases — clearly labelled as demonstration projects until
 * genuine client project screenshots and verified outcomes are supplied.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: "sethiya-industries-kota-local-seo",
    title: "Sethiya Industries — Kota Local Search & GMB Presence",
    clientType: "Official Client Portfolio (digiteeworld.com)",
    label: "Verified Client Work",
    industry: "Retail",
    category: "Google Business Profile",
    serviceRoute: "/services/google-business-profile",
    summary:
      "Local search and Google Business Profile optimization in Kota, achieving #1 Rank local search visibility for 'Best Furniture Shop In Kota' with 4.5 ★ (116 reviews).",
    background:
      "Sethiya Industries in Kota, Rajasthan needed stronger local discovery when shoppers searched for furniture showrooms nearby.",
    requirements:
      "Google Business Profile category optimization, local keyword alignment, review strategy, and consistent business details.",
    objectives:
      "Improve Maps and local search visibility for high-intent local furniture queries in Kota.",
    strategy:
      "Structured GMB optimization, localized keyword signals, and ongoing profile activity.",
    deliverables: [
      "Google Business Profile optimization",
      "Local SEO keyword alignment ('Best Furniture Shop In Kota')",
      "4.5 ★ Rating across 116 verified customer reviews",
      "#1 Rank local search visibility",
    ],
    previewType: "gbp",
    imagePath: "/images/service-gbp-overview.jpg",
    imageAlt:
      "Google Business Profile optimization dashboard with Maps pin and review workflow checklist",
    isDemo: false,
  },
  {
    slug: "kings-nutritions-social-media-growth",
    title: "Kings Nutritions — Social Media Content & Reach",
    clientType: "Official Client Portfolio (digiteeworld.com)",
    label: "Verified Client Work",
    industry: "Retail",
    category: "Social Media Marketing",
    serviceRoute: "/services/social-media-marketing",
    summary:
      "Social media marketing and short-form video growth delivering 443.6K views (30D) and 3,916 followers.",
    background:
      "Kings Nutritions sought consistent audience reach and brand recall across social feeds.",
    requirements:
      "Structured content calendar, engaging visual creatives, and consistent posting cadence.",
    objectives:
      "Expand organic reach, views, and community growth across 30-day cycles.",
    strategy:
      "Produced focused short-form social reels and repeatable content pillars.",
    deliverables: [
      "Social media content strategy",
      "Reels & short-form creative production",
      "443.6K views in 30 days",
      "3,916 followers grown",
    ],
    previewType: "social",
    imagePath: "/images/service-social-reels.jpg",
    imageAlt: "Social media vertical reel production studio setup",
    isDemo: false,
  },
  {
    slug: "hanumanvibes5-social-engagement",
    title: "HanumanVibes5 — Short-Form Video & Audience Engagement",
    clientType: "Official Client Portfolio (digiteeworld.com)",
    label: "Verified Client Work",
    industry: "Local Service Businesses",
    category: "Social Media Marketing",
    serviceRoute: "/services/social-media-marketing",
    summary:
      "Creative social media production driving 167.8K+ views, 27.8K engagements, and 945 new followers.",
    background:
      "Built consistent devotional and cultural short-form visual storytelling tailored for high shareability.",
    requirements:
      "Consistent visual aesthetic, optimized video pacing, and hashtag discovery.",
    objectives:
      "Drive high audience engagement and organic follower acquisition.",
    strategy:
      "Optimized vertical video hooks, captions, and posting timing.",
    deliverables: [
      "167.8K+ video views",
      "27.8K audience engagements",
      "945 new followers",
      "Consistent reel formatting",
    ],
    previewType: "social",
    imagePath: "/images/service-social-reels.jpg",
    imageAlt: "Studio camera and smartphone capturing 9:16 social reels",
    isDemo: false,
  },
  {
    slug: "ai-story-right-youtube-growth",
    title: "AI Story Right — YouTube Channel & Video SEO",
    clientType: "Official Client Portfolio (digiteeworld.com)",
    label: "Verified Client Work",
    industry: "Education",
    category: "Video Production",
    serviceRoute: "/services/social-media-marketing",
    summary:
      "YouTube marketing, thumbnail strategy, and video SEO achieving 36.7K+ subscribers and 100K+ video views.",
    background:
      "AI Story Right partnered for scalable YouTube content packaging, metadata SEO, and audience retention.",
    requirements:
      "Click-worthy thumbnails, keyword-optimized video titles, and consistent upload rhythm.",
    objectives:
      "Grow subscriber base and sustained organic video views.",
    strategy:
      "Combined YouTube SEO metadata structure with compelling thumbnail & title pairing.",
    deliverables: [
      "YouTube channel setup & branding",
      "Thumbnail & title strategy",
      "36.7K+ subscribers",
      "100K+ video views",
    ],
    previewType: "ads",
    imagePath: "/images/service-ads-ecommerce.jpg",
    imageAlt: "YouTube and digital growth analytics workstation",
    isDemo: false,
  },
  {
    slug: "solanki-flour-mill-kota-local-seo",
    title: "Solanki Flour Mill — Kota Local Search #1 Ranking",
    clientType: "Official Client Portfolio (digiteeworld.com)",
    label: "Verified Client Work",
    industry: "Retail",
    category: "Google Business Profile",
    serviceRoute: "/services/google-business-profile",
    summary:
      "Local SEO and Google Business Profile optimization achieving #1 Google Rank for 'Best Atta Chakki in Kota'.",
    background:
      "Local neighborhood and citywide customers searched Google Maps for fresh flour mills in Kota.",
    requirements:
      "Accurate GMB categories, consistent NAP citations, and local keyword optimization.",
    objectives:
      "Capture near-me Google Search and Maps visibility across Kota.",
    strategy:
      "Targeted local SEO tuning and Google Business Profile optimization.",
    deliverables: [
      "GMB profile & category optimization",
      "Local citation & NAP alignment",
      "#1 Google Rank for 'Best Atta Chakki in Kota'",
    ],
    previewType: "gbp",
    imagePath: "/images/service-gbp-overview.jpg",
    imageAlt:
      "Google Business Profile search listing, Maps pin, and local SEO checklist mockup",
    isDemo: false,
  },
  {
    slug: "e-vidyaniketan-kota-education-seo",
    title: "E-Vidyaniketan — Kota Education Local Search Visibility",
    clientType: "Official Client Portfolio (digiteeworld.com)",
    label: "Verified Client Work",
    industry: "Education",
    category: "Google Business Profile",
    serviceRoute: "/services/google-business-profile",
    summary:
      "Local search positioning for E-Vidyaniketan in Kota achieving Top Google Rank for 'Physics with Vaibhav in Kota'.",
    background:
      "Students and parents searching in Kota needed clear, verified discovery for coaching classes.",
    requirements:
      "Search visibility for faculty-specific and institute queries in Kota.",
    objectives:
      "Ensure top local search placement for targeted education keywords.",
    strategy:
      "Structured local SEO and Google Business Profile keyword alignment.",
    deliverables: [
      "Local SEO optimization",
      "GMB course & institute alignment",
      "Top Google Rank for 'Physics with Vaibhav in Kota'",
    ],
    previewType: "website",
    imagePath: "/images/service-web-dev.jpg",
    imageAlt: "Modern educational digital presence across desktop and mobile",
    isDemo: false,
  },
  {
    slug: "healthcare-clinic-digital-foundation-demo",
    title: "Multi-Specialty Clinic Digital Hub & Web Architecture",
    clientType: "Demonstration Showcase",
    label: "Demonstration Showcase",
    industry: "Healthcare",
    category: "Website Development",
    serviceRoute: "/services/website-development",
    summary:
      "A demonstration healthcare web architecture pairing clear specialist profiles with local Google Business Profile alignment.",
    background:
      "Demonstration concept designed for clinics and diagnostic centres seeking clearer mobile appointment pathways.",
    requirements:
      "Fast mobile load times, department clarity, WhatsApp & call access, and accurate local map integration.",
    objectives:
      "Reduce friction between local search discovery and patient enquiry submission.",
    strategy:
      "Structured service pages, accessible typography, clear doctor schedules, and consistent clinic NAP data.",
    deliverables: [
      "Responsive clinic website blueprint",
      "Specialist directory layout",
      "WhatsApp & call integration pattern",
      "Local business structured schema",
    ],
    previewType: "website",
    imagePath: "/images/service-web-dev.jpg",
    imageAlt: "Multi-device clinic website interface demonstration",
    isDemo: true,
  },
  {
    slug: "real-estate-corporate-identity-demo",
    title: "Residential Developer Identity & NFC Collateral System",
    clientType: "Demonstration Showcase",
    label: "Demonstration Showcase",
    industry: "Real Estate",
    category: "Branding",
    serviceRoute: "/services/branding",
    summary:
      "Demonstration brand identity kit spanning logo guidelines, NFC/digital business cards, brochures, and outdoor banners.",
    background:
      "Built as a visual demonstration of corporate identity standards for property developers and architecture studios.",
    requirements:
      "Distinctive print-ready brochures, consistent typography, digital business cards, and site-office signage.",
    objectives:
      "Present residential projects with clarity, editorial restraint, and consistent brand authority.",
    strategy:
      "Paired a restrained corporate palette with structured editorial grid rules across print and digital assets.",
    deliverables: [
      "Brand identity & typography sheet",
      "Digital & NFC business card mockup",
      "Brochure & banner layout system",
      "Social creative starter templates",
    ],
    previewType: "branding",
    imagePath: "/images/service-branding-nfc.jpg",
    imageAlt: "Corporate identity suite with NFC tap card and brochure",
    isDemo: true,
  },
  {
    slug: "retail-shopping-feed-architecture-demo",
    title: "Retail E-commerce Storefront & Shopping Feed Setup",
    clientType: "Demonstration Showcase",
    label: "Demonstration Showcase",
    industry: "Retail",
    category: "E-commerce",
    serviceRoute: "/services/google-shopping-ads",
    summary:
      "Demonstration e-commerce catalog structured for Google Merchant Center product feeds and Shopping Ads clarity.",
    background:
      "Created to illustrate how retail businesses connect online product inventories with Google Shopping listings.",
    requirements:
      "Clean product titles, structured attributes, image clarity, checkout flow, and conversion tracking readiness.",
    objectives:
      "Ensure product feeds remain accurate and aligned with storefront pricing and availability.",
    strategy:
      "Standardized product taxonomy, high-clarity product thumbnails, and Merchant Center compliance checks.",
    deliverables: [
      "E-commerce catalog structure",
      "Merchant Center feed blueprint",
      "Product title & attribute checklist",
      "Conversion event mapping",
    ],
    previewType: "ads",
    imagePath: "/images/service-ads-ecommerce.jpg",
    imageAlt: "Retail e-commerce storefront and product catalog desk",
    isDemo: true,
  },
];

export const INDUSTRIES = [
  {
    name: "Healthcare",
    subtitle: "Hospitals, clinics and diagnostic centres",
  },
  {
    name: "Education",
    subtitle: "Institutes, schools, colleges and EdTech",
  },
  {
    name: "Real Estate",
    subtitle: "Developers, townships and commercial properties",
  },
  {
    name: "Restaurants and Cafes",
    subtitle: "Dining venues, cafes, bakeries and hospitality",
  },
  {
    name: "Hotels",
    subtitle: "Boutique stays, resorts and banquet properties",
  },
  {
    name: "Retail",
    subtitle: "Showrooms, apparel, jewellery and electronics",
  },
  {
    name: "Architecture and Interior Design",
    subtitle: "Design studios and turnkey interior practices",
  },
  {
    name: "Manufacturing",
    subtitle: "Industrial suppliers, stone and B2B enterprises",
  },
  {
    name: "Solar and EV Businesses",
    subtitle: "Solar EPCs, EV showrooms and energy services",
  },
  {
    name: "Local Service Businesses",
    subtitle: "Salons, fitness, automotive and professional services",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "AI-First Approach",
    description:
      "Integrating practical AI-assisted workflows for enquiry capture, content drafting, and business follow-up.",
  },
  {
    title: "Local Market Understanding",
    description:
      "Grounded in Kota, Rajasthan, with insight into how local customers search, compare, and build trust.",
  },
  {
    title: "Customized Strategies",
    description:
      "Every clinic, institute, showroom, or manufacturer receives a tailored roadmap matched to its goals.",
  },
  {
    title: "Professional Creative Production",
    description:
      "Consistent visual direction across web interfaces, social reels, corporate brochures, and brand identity.",
  },
  {
    title: "Transparent Communication",
    description:
      "Clear scope, honest reporting, no invented guarantees, and client ownership of digital assets.",
  },
  {
    title: "Performance-Focused Solutions",
    description:
      "Websites, profiles, and campaigns structured around genuine business enquiries and usability.",
  },
  {
    title: "Dedicated Support",
    description:
      "We stay alongside your team from initial setup through ongoing optimization and reporting.",
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Discover",
    description: "Understand your business model, audience, and existing digital presence.",
  },
  {
    step: "02",
    title: "Research",
    description: "Audit local search demand, competitors, and channel opportunities.",
  },
  {
    step: "03",
    title: "Strategy",
    description: "Define clear objectives, positioning, and channel priorities.",
  },
  {
    step: "04",
    title: "Design",
    description: "Craft editorial interfaces, brand systems, and campaign creatives.",
  },
  {
    step: "05",
    title: "Execute",
    description: "Build websites, optimize profiles, and launch structured campaigns.",
  },
  {
    step: "06",
    title: "Optimize",
    description: "Refine messaging, search terms, speed, and conversion paths.",
  },
  {
    step: "07",
    title: "Grow",
    description: "Review transparent reports and scale what produces real enquiries.",
  },
];
