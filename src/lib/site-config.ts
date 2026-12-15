export const SITE_CONFIG = {
  companyName: "DIGITEE WORLD",
  tagline: "Physics of Business Growth",
  positioning: "AI-First Digital Marketing Company",
  founded: "June 2022",
  domain: "digiteeworld.com",
  siteUrl: "https://digiteeworld.com",
  location: "Kota, Rajasthan & Indore, Madhya Pradesh, India",
  workingHours: "Mon – Sat, 10 AM – 7 PM",
  email: "info@digiteeworld.com",
  secondaryEmail: "digiteeworld@gmail.com",
  phoneDisplay: "+91 72979 88805",
  secondaryPhoneDisplay: "+91 91164 09905",
  whatsappNumber: "917297988805",
  verifiedAddress: "Kota, Rajasthan, India (Head Office)",
  offices: [
    {
      label: "Head Office — Kota",
      address: "Kota, Rajasthan, India",
      phone: "+91 72979 88805",
      email: "info@digiteeworld.com",
      mapUrl: "https://maps.google.com/?q=Kota,Rajasthan",
    },
    {
      label: "Corporate Office — Indore",
      address: "Indore, Madhya Pradesh, India",
      phone: "+91 91164 09905",
      email: "digiteeworld@gmail.com",
      mapUrl: "https://maps.google.com/?q=Indore,MadhyaPradesh",
    },
  ],
  socialLinks: {
    instagram: "https://www.instagram.com/digitee_world",
    facebook: "https://www.facebook.com/share/1EWKK4uYUr/",
    youtube: "https://youtube.com/@digiteeworld",
    linkedin: "https://in.linkedin.com/in/digitee-world-94523b418",
    x: "https://x.com/Digitee_World",
  },
  suppliedLogoPath: "/brand/logo.png",
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    "Hi Digitee World, I would like to book a free digital growth consultation.";
  const digits = SITE_CONFIG.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(
    customMessage || defaultMsg
  )}`;
}
