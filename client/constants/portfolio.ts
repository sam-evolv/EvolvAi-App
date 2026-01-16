export interface Project {
  id: string;
  name: string;
  tag: string;
  summary: string;
  url: string;
  image: any;
  icon: string;
}

export const portfolioProjects: Project[] = [
  {
    id: "1",
    name: "Carrig Wind Farm",
    tag: "Renewable Energy",
    summary: "A proposed onshore wind energy development.",
    url: "https://wind-farm-website.netlify.app",
    image: require("../../assets/images/carrig-wind-farm.png"),
    icon: "wind",
  },
  {
    id: "2",
    name: "Riverstick Motors",
    tag: "CVRT Testing Centre",
    summary: "From manual phone bookings to simple online scheduling.",
    url: "https://www.riverstickmotors.ie",
    image: require("../../assets/images/riverstick-motors.png"),
    icon: "truck",
  },
  {
    id: "3",
    name: "The Howliday Inn",
    tag: "Dog Daycare & Boarding",
    summary: "Trial-day gating and smooth online booking UX.",
    url: "https://www.thehowlidayinn.ie",
    image: require("../../assets/images/howliday-inn.png"),
    icon: "heart",
  },
  {
    id: "4",
    name: "Riverstick Industries",
    tag: "Aggregates & Bark Mulch",
    summary: "Product-led showroom with local SEO.",
    url: "https://www.riverstickindustries.ie",
    image: require("../../assets/images/riverstick-industries.png"),
    icon: "layers",
  },
  {
    id: "5",
    name: "Keane Site Services",
    tag: "Groundworks & Demolition",
    summary: "Hero video + interactive service pages.",
    url: "https://www.keanesiteservices.ie",
    image: require("../../assets/images/keane-site-services.png"),
    icon: "tool",
  },
  {
    id: "6",
    name: "Greene Mechanical Group",
    tag: "Plumbing & Heating",
    summary: "Trade website for a Cork-based M&E contractor.",
    url: "https://legendary-douhua-9f04e5.netlify.app",
    image: require("../../assets/images/greene-mechanical-group.png"),
    icon: "settings",
  },
  {
    id: "7",
    name: "LD Dance Studio",
    tag: "Dance School",
    summary: "Bookings, class info, strong hero.",
    url: "https://jolly-narwhal-ef0f00.netlify.app",
    image: require("../../assets/images/ld-dance-studio.png"),
    icon: "music",
  },
];

export const bookingStackModules = [
  {
    id: "1",
    icon: "globe",
    name: "Site",
    description: "Beautiful, responsive websites",
  },
  {
    id: "2",
    icon: "calendar",
    name: "Booking",
    description: "Real-time availability",
  },
  {
    id: "3",
    icon: "credit-card",
    name: "Payments",
    description: "Secure online payments",
  },
  {
    id: "4",
    icon: "mail",
    name: "Confirmations",
    description: "Automated email & SMS",
  },
  {
    id: "5",
    icon: "star",
    name: "Reviews",
    description: "Customer feedback system",
  },
  {
    id: "6",
    icon: "bar-chart-2",
    name: "Analytics",
    description: "Track your growth",
  },
];

export const pricingPackages = {
  websiteOnly: {
    name: "Website Only",
    price: 1200,
    description: "Perfect for businesses that need a professional online presence.",
    features: [
      "Custom design",
      "Mobile responsive",
      "SEO optimised",
      "Contact forms",
      "Social media links",
    ],
  },
  websiteBooking: {
    name: "Website + Booking",
    price: 2400,
    popular: true,
    description: "Complete solution for businesses that take appointments or bookings.",
    features: [
      "Everything in Website Only",
      "Real-time booking system",
      "Online payments (Stripe)",
      "Automated confirmations",
      "Calendar sync",
      "Customer dashboard",
      "Review collection",
      "Analytics dashboard",
    ],
  },
};

export const businessTypes = [
  "Dog Daycare",
  "DOE Testing Centre",
  "Dance School",
  "Barber",
  "Gym",
  "Plumber",
  "Other",
];

export const pageOptions = [
  { label: "1-2 pages", value: "1-2", count: 2 },
  { label: "3-5 pages", value: "3-5", count: 5 },
  { label: "6-10 pages", value: "6-10", count: 10 },
  { label: "10+ pages", value: "10+", count: 15 },
];
