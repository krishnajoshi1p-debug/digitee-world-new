import React from "react";
import {
  MapPin,
  Globe,
  Clapperboard,
  Target,
  TrendingUp,
  ShoppingBag,
  Palette,
  Layers,
  Store,
} from "lucide-react";

export function ServiceIcon({
  slug,
  className = "h-5 w-5",
}: {
  slug: string;
  className?: string;
}) {
  switch (slug) {
    case "basic-website":
    case "website-development":
      return <Globe className={className} />;
    case "professional-website":
      return <Layers className={className} />;
    case "ecommerce-website":
      return <Store className={className} />;
    case "social-media-marketing":
      return <Clapperboard className={className} />;
    case "branding":
      return <Palette className={className} />;
    case "meta-ads":
      return <Target className={className} />;
    case "google-ads":
    case "google-ads-meta":
      return <TrendingUp className={className} />;
    case "google-shopping-ads":
      return <ShoppingBag className={className} />;
    case "google-business-profile":
      return <MapPin className={className} />;
    default:
      return <Globe className={className} />;
  }
}
