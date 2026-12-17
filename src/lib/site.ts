export const SITE = {
  name: "AutoDome",
  tagline: "Powering Smarter Mobility Through Advanced Vehicle Technology",
  logoUrl: "https://autodome.ae/autodome-logo.png",
  socialLinks: [
    { label: "LinkedIn", url: "https://www.linkedin.com/company/autodome-by-adl-automotive/" },
    { label: "Instagram", url: "https://instagram.com/autodome.ae?dlrf=bWN5amd0YnU0OXYy" },
    { label: "Facebook", url: "https://www.facebook.com/share/1A89DGnNJk/" },
  ],
  storefront: {
    name: "ADL Automotive",
    url: "https://test.adlautomotive.com/products",
  },
  email: "office@autodome.ae",
  phones: ["+971 6 565 8212", "+971 52 191 4444"],
  whatsapp: "971521914444",
  address: "407A, Al Sajaa Industrial, Sharjah — United Arab Emirates",
  hours: [
    { days: "Monday – Friday", time: "8:00 AM – 7:00 PM" },
    { days: "Saturday", time: "8:00 AM – 6:00 PM" },
    { days: "Sunday", time: "Closed" },
  ],
  mapQuery: "AutoDome+Truck+Diagnostic+Centre,+Al+Sajaa+Industrial,+Sharjah",
} as const;

export const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#solutions", hasServicesMenu: true },
  { label: "Training", href: "/#training" },
  { label: "Online Store", href: "/#store" },
  { label: "Contact", href: "/contact" },
] as const;

export const REVIEWS_URL =
  "https://www.google.com/maps/place/AutoDome+%7C+Truck+Diagnostic+Centre/@25.3023253,55.6268803,17z/data=!4m8!3m7!1s0x3ef5f3a453b79363:0xcbef8cf83bbe4f94!8m2!3d25.3421411!4d55.6481055!9m1!1b1!16s%2Fg%2F11vt6z1nmb?hl=en&entry=ttu";
