export interface ServiceDetailSpec {
  slug:
    | "google-business-profile"
    | "website-development"
    | "social-media-marketing"
    | "meta-ads"
    | "google-ads"
    | "google-shopping-ads"
    | "branding";
  whyBusinessNeedsIt: string;
  problemsSolved: string[];
  whoNeedsIt: string[];
  clientInputsRequired: string[];
  excludedOrOptional: string[];
  faqs: { q: string; a: string }[];
}

export const SERVICE_DETAIL_SPECS: Record<
  ServiceDetailSpec["slug"],
  ServiceDetailSpec
> = {
  "google-business-profile": {
    slug: "google-business-profile",
    whyBusinessNeedsIt:
      "Local customers increasingly verify ratings, directions, timings, and phone numbers directly on Google Search and Google Maps before visiting or calling a business.",
    problemsSolved: [
      "Incomplete or unverified Google Maps listings losing nearby enquiries",
      "Inconsistent Name, Address, and Phone (NAP) across local directories",
      "Wrong business categories hiding services from intent searches",
      "Unanswered reviews and outdated photos reducing customer confidence",
    ],
    whoNeedsIt: [
      "Clinics, diagnostic centers, and hospitals in Kota",
      "Coaching institutes, schools, and local training academies",
      "Restaurants, cafes, hotels, and retail showrooms",
      "Furniture, hardware, solar, and local service businesses",
    ],
    clientInputsRequired: [
      "Existing Google Business Profile manager access (or verification contact)",
      "Verified business address, service areas, timings, and phone numbers",
      "High-resolution storefront, team, and product/service photographs",
      "Official service list and primary geographic focus",
    ],
    excludedOrOptional: [
      "Third-party paid local directory fees (if separately chosen)",
      "Physical acrylic/NFC Google review stand printing & courier delivery (optional add-on)",
      "Paid Google Search Ads budget (covered separately under Google Ads)",
    ],
    faqs: [
      {
        q: "Does DIGITEE WORLD guarantee #1 ranking or a fixed number of reviews?",
        a: "No. Rankings depend on relevance, distance, prominence, and Google algorithm updates, and reviews must come organically from genuine customers.",
      },
      {
        q: "How long does profile optimization usually take to reflect?",
        a: "Initial profile cleanup, category alignment, and citation work typically start immediately, while consistent ranking movement is tracked across monthly cycles.",
      },
    ],
  },
  "website-development": {
    slug: "website-development",
    whyBusinessNeedsIt:
      "A fast, clear website acts as your 24/7 digital headquarters—turning search, Maps, and social visitors into structured calls, WhatsApp messages, and form enquiries.",
    problemsSolved: [
      "Slow or non-responsive websites hurting mobile visitor trust",
      "Disconnected enquiry forms that lose customer leads",
      "Poor SEO page structure preventing organic Google indexing",
      "Outdated layouts that do not reflect business credibility",
    ],
    whoNeedsIt: [
      "Startups and local service businesses launching their first 5-page site (Basic)",
      "Hospitals, institutes, and growing firms needing dynamic pages & blogs (Professional)",
      "Manufacturers, retail stores, and D2C brands selling products online (E-commerce)",
      "Companies requiring custom web applications or admin portals",
    ],
    clientInputsRequired: [
      "Official brand logo, business profile, and contact details",
      "List of services/products, high-resolution images, and target city keywords",
      "Domain registrar and hosting access (or guidance before launch)",
      "Payment gateway merchant KYC (only for E-commerce builds)",
    ],
    excludedOrOptional: [
      "Domain registration, cloud hosting, and premium third-party plugin licenses (scoped clearly in quotation)",
      "Ongoing paid advertising spend or monthly social media management",
      "Studio product photography or custom copywriting beyond agreed page count",
    ],
    faqs: [
      {
        q: "What is the difference between Basic, Professional, and E-commerce Websites?",
        a: "Basic covers up to 5 pages with core mobile, SEO, WhatsApp, and contact setup; Professional expands to up to 15 pages with dynamic blog, speed tuning, and Google Analytics/Search Console; E-commerce adds unlimited products, cart/checkout, payment gateway, coupons, and an admin dashboard.",
      },
      {
        q: "Why are prices not listed upfront on the website?",
        a: "Scope varies by page count, dynamic modules, integrations, and custom assets—custom quotations are shared after understanding exact requirements.",
      },
    ],
  },
  "social-media-marketing": {
    slug: "social-media-marketing",
    whyBusinessNeedsIt:
      "Consistent visual content across Instagram, Facebook, LinkedIn, and YouTube keeps your brand memorable when customers compare options locally or regionally.",
    problemsSolved: [
      "Irregular posting without a planned content calendar",
      "Generic templates that fail to show real business authenticity",
      "Low engagement on reels, carousels, and short-form video",
      "Unclear messaging between brand awareness posts and enquiry prompts",
    ],
    whoNeedsIt: [
      "Restaurants, cafes, salons, boutiques, and retail brands",
      "Clinics, healthcare specialists, and educational creators",
      "Real estate developers, architects, and interior studios",
      "B2B brands growing LinkedIn & YouTube authority",
    ],
    clientInputsRequired: [
      "Instagram, Facebook, LinkedIn, or YouTube account access",
      "Brand guidelines, logo files, and raw photos or clinic/store footage",
      "Monthly offers, key USPs, and approval contact person",
    ],
    excludedOrOptional: [
      "Paid Meta Ads budget or Instagram boosting spend (billed directly by Meta)",
      "On-site cinema camera shoots outside agreed local scope (optional)",
      "Influencer talent fees if third-party creators are contracted",
    ],
    faqs: [
      {
        q: "What is the difference between Social Media Marketing and Meta Ads?",
        a: "Social Media Marketing builds organic content calendars, reels, carousels, and profile consistency, whereas Meta Ads focuses on paid audience targeting, retargeting, and ad budget optimization.",
      },
      {
        q: "Do you handle both Instagram Reels and YouTube video strategy?",
        a: "Yes—vertical 9:16 reels, carousel design, video editing, captions, hashtags, and YouTube content structure are covered under our social & video scope.",
      },
    ],
  },
  "meta-ads": {
    slug: "meta-ads",
    whyBusinessNeedsIt:
      "Paid Facebook and Instagram campaigns put tailored offers and lead forms directly in front of local audiences by city radius, interests, and retargeting signals.",
    problemsSolved: [
      "Boosting posts blindly without structured audience or funnel testing",
      "Low-intent enquiries caused by generic ad copy and targeting",
      "Missing Meta Pixel / conversion tracking across landing pages",
      "Creative fatigue when the same static post runs too long",
    ],
    whoNeedsIt: [
      "Educational institutes during admission seasons",
      "Clinics, wellness studios, and local retail promotions",
      "Real estate projects generating qualified site-visit enquiries",
      "E-commerce & D2C businesses retargeting website visitors",
    ],
    clientInputsRequired: [
      "Meta Business Manager & Ad Account access with client billing active",
      "Website URL (if driving traffic/conversions) for Pixel setup",
      "Approved offer details, target radius/cities, and monthly ad budget ceiling",
    ],
    excludedOrOptional: [
      "Direct Meta ad spend (paid directly via the client's Meta billing method)",
      "Full website rebuilds if landing pages require structural changes",
      "Physical video shoot travel outside Kota/Indore unless scoped",
    ],
    faqs: [
      {
        q: "Do you own my Meta Ad Account or does my business keep ownership?",
        a: "Your business always retains direct ownership of its Meta Business Manager, Ad Account, and billing method.",
      },
      {
        q: "Can you start with simple Instagram Boosting and scale to full Meta Ads?",
        a: "Yes—our Google Ads + Meta inventory preserves both Instagram Boosting / Facebook Campaigns and full multi-adset Meta Ads funnel management.",
      },
    ],
  },
  "google-ads": {
    slug: "google-ads",
    whyBusinessNeedsIt:
      "Google Search and YouTube Ads capture buyers at the exact moment they search for your services, helping businesses reach high-intent prospects quickly.",
    problemsSolved: [
      "Ad spend wasted on irrelevant search queries without negative keywords",
      "Ads pointing to generic homepages instead of service-matched pages",
      "No call or form conversion tracking to measure real enquiry cost",
      "Unmonitored broad-match keyword drift",
    ],
    whoNeedsIt: [
      "Emergency or high-intent healthcare, dental, and hospital services",
      "Coaching institutes, B2B industrial suppliers, and solar/EV firms",
      "Home services, packers, real estate, and regional franchises",
    ],
    clientInputsRequired: [
      "Google Ads account access with direct client payment profile",
      "Target cities/pin codes, core profitable services, and priority URLs",
      "Access to Google Analytics / website header for conversion tag verification",
    ],
    excludedOrOptional: [
      "Google Ads click spend (billed directly by Google to client card/netbanking)",
      "Google Merchant Center / Shopping Feed management (handled under Google Shopping Ads)",
      "Separate website redesigns if a dedicated landing page is requested",
    ],
    faqs: [
      {
        q: "Do you promise a guaranteed number of leads or fixed cost-per-lead?",
        a: "No—search CPC, competition, and conversion rates vary by market and landing page speed. We provide transparent tracking and ongoing negative-keyword optimization.",
      },
      {
        q: "Are Search Ads and YouTube Ads included?",
        a: "Yes, Search Ads, YouTube Ads, keyword research, negative keyword hygiene, conversion tracking, and landing page guidance are core deliverables.",
      },
    ],
  },
  "google-shopping-ads": {
    slug: "google-shopping-ads",
    whyBusinessNeedsIt:
      "Shopping Ads display product photos, titles, and prices at the top of Google Search results—connecting ready-to-buy shoppers directly with e-commerce product pages.",
    problemsSolved: [
      "Merchant Center disapprovals and feed policy mismatches",
      "Unoptimized product titles failing to match buyer search terms",
      "Missing purchase conversion values hindering ROAS visibility",
      "Low-margin SKUs consuming budget without segmentation",
    ],
    whoNeedsIt: [
      "E-commerce storefronts and retail brands shipping regionally or pan-India",
      "D2C lifestyle, furniture, electronics, and healthcare product sellers",
      "Stores migrating from social selling to search-driven product sales",
    ],
    clientInputsRequired: [
      "Google Merchant Center & Google Ads access with direct ad billing",
      "E-commerce store product feed access (Shopify, WooCommerce, or custom XML)",
      "Clear shipping, return, privacy, and contact pages compliant with Merchant policies",
    ],
    excludedOrOptional: [
      "Google Ads Shopping click spend (billed directly by Google)",
      "Full e-commerce store creation (covered separately under E-commerce Website)",
      "Studio product photography if existing images do not meet feed rules",
    ],
    faqs: [
      {
        q: "Why do you offer Google Shopping Ads separately from Google Ads + Meta?",
        a: "Shopping Ads require Google Merchant Center setup, XML/product feed optimization, SKU title hygiene, and Merchant policy compliance alongside standard Search Ads.",
      },
      {
        q: "What needs to be ready on our website before Merchant Center verification?",
        a: "Accurate business contact info, clear refund/shipping/terms policies, matching currency/prices, and clean product imagery.",
      },
    ],
  },
  branding: {
    slug: "branding",
    whyBusinessNeedsIt:
      "Consistent visual identity—from your logo and corporate stationery to NFC smart cards and WhatsApp collateral—makes your business instantly recognizable and trustworthy.",
    problemsSolved: [
      "Fragmented visuals using mismatched fonts and colors across print and social",
      "Paper visiting cards thrown away instead of instant digital/NFC saving",
      "Brochures and outdoor banners lacking clear hierarchy",
      "Weak brand recall when competing in crowded local markets",
    ],
    whoNeedsIt: [
      "New startups launching formal corporate identity from day one",
      "Established Kota & Indore businesses refreshing outdated logos and print kits",
      "Sales teams, real estate advisors, and clinics adopting NFC/Digital Cards",
    ],
    clientInputsRequired: [
      "Company name, tagline, core values, and target audience preferences",
      "Existing brand assets (if refreshing) plus contact info for NFC/Digital cards",
      "Dimensions and print specifications for brochures or outdoor banners",
    ],
    excludedOrOptional: [
      "Bulk offset paper printing & physical banner fabrication (digital print-ready files supplied; NFC hardware shipped if ordered)",
      "Paid social or search campaign media spend",
      "Full multi-page web development (handled under Website Development)",
    ],
    faqs: [
      {
        q: "Are both Digital Business Cards and NFC Business Cards included in Branding?",
        a: "Yes—our Branding scope preserves Logo Design, Digital Business Cards, NFC Business Cards, Brochure Design, Banner Design, Social Media Creatives, Corporate Identity, Brand Strategy, and WhatsApp Marketing.",
      },
      {
        q: "Can we request source files for our logo and print brochures?",
        a: "Yes—final approved brand deliveries include structured vector and print-ready artwork formats.",
      },
    ],
  },
};
