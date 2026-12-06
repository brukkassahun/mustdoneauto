// MustDone Auto — Brand Configuration
// Contact info from SourcingBros (unified across Bk's sites)

export const CONFIG = {
  brand: "MustDone Auto",
  tagline: "China Car Export & Sourcing Specialists",
  domain: "mustdoneauto.com",
  
  whatsapp: process.env.WHATSAPP_NUMBER || "+86 133 8026 2534",
  whatsappRaw: (process.env.WHATSAPP_NUMBER || "+86 133 8026 2534").replace(/[^\d]/g, ""),
  wechat: process.env.WECHAT_ID || "bnaruto95",
  email: process.env.CONTACT_EMAIL || "contact@sourcingbros.com",
  
  // Ghana office
  ghanaOffice: {
    name: "MustDone Auto Ghana",
    contact: "Michael Benguy",
    phone: "+233 53 519 8356",
    location: "Accra, Ghana",
  },
  
  // Social
  social: {
    facebook: "",
    instagram: "",
    tiktok: "",
  },
};

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Top Chinese Brands", href: "/top-chinese-cars" },
  { label: "Inventory", href: "/inventory" },
  { label: "How It Works", href: "/process" },
  { label: "Track Container", href: "/track" },
  { label: "Loading Videos", href: "/videos" },
  { label: "Get Quote", href: "/quote" },
];
