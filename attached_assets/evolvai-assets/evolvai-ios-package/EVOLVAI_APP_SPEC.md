# EvolvAi iOS App Specification

Complete asset and content package for building the EvolvAi iOS app.

---

## 1. BRAND COLORS

### Primary Brand Colors
| Name | Hex Code | RGB | Usage |
|------|----------|-----|-------|
| Evo Black | `#0A0A0B` | rgb(10, 10, 11) | Primary background |
| Evo Graphite | `#1A1B1F` | rgb(26, 27, 31) | Card backgrounds, borders |
| Evo Purple | `#7A3CF0` | rgb(122, 60, 240) | Primary accent, buttons, highlights |
| Evo Blue | `#3AA0FF` | rgb(58, 160, 255) | Secondary accent, links |
| Evo Lilac | `#E9E3FF` | rgb(233, 227, 255) | Light accent |
| Evo Text | `#EDEEF2` | rgb(237, 238, 242) | Primary text color |

### Alternate/Neon Colors
| Name | Hex Code | Usage |
|------|----------|-------|
| Background | `#0b0b0f` | Main app background |
| Foreground | `#eaeaf2` | Text color |
| Brand Purple | `#8b5cf6` | Alternative purple |
| Neon Cyan | `#00D4FF` | Accent effects |
| Neon Magenta | `#FF00FF` | Accent effects |
| Neon Pink | `#F20089` | Accent effects |

### Gradients
- **Text Gradient**: `linear-gradient(135deg, #3AA0FF, #7A3CF0)`
- **Glassmorphism**: `rgba(26, 27, 31, 0.85)` with border `rgba(122, 60, 240, 0.2)`
- **Neon Glow Shadow**: `0 0 20px rgba(122, 60, 240, 0.4), 0 0 40px rgba(58, 160, 255, 0.3)`

---

## 2. TYPOGRAPHY

### Fonts
- **Primary Font**: Inter (weights 300-700)
- **Display/Headings**: Space Grotesk (system-ui fallback)

### Font Loading
- Use `display: 'swap'` for immediate text visibility
- Inter is a Google Font: https://fonts.google.com/specimen/Inter
- Space Grotesk: https://fonts.google.com/specimen/Space+Grotesk

---

## 3. PORTFOLIO PROJECTS

### Project 1: Carrig Wind Farm
- **Tag**: Renewable Energy
- **Summary**: A proposed onshore wind energy development.
- **Live URL**: https://wind-farm-website.netlify.app
- **Image**: `images/portfolio/carrig-wind-farm.png`

### Project 2: Riverstick Motors
- **Tag**: CVRT Testing Centre
- **Summary**: From manual phone bookings to simple online scheduling.
- **Live URL**: https://www.riverstickmotors.ie
- **Image**: `images/portfolio/riverstick-motors.png`

### Project 3: Howliday Inn
- **Tag**: Dog Daycare & Boarding
- **Summary**: Trial-day gating and smooth online booking UX.
- **Live URL**: https://www.thehowlidayinn.ie
- **Image**: `images/portfolio/howliday-inn.png`

### Project 4: Riverstick Industries
- **Tag**: Aggregates & Bark Mulch
- **Summary**: Product-led showroom with local SEO.
- **Live URL**: https://www.riverstickindustries.ie
- **Image**: `images/portfolio/riverstick-industries.png`

### Project 5: Keane Site Services
- **Tag**: Groundworks & Demolition
- **Summary**: Hero video + interactive service pages.
- **Live URL**: https://www.keanesiteservices.ie
- **Image**: `images/portfolio/keane-site-services.png`

### Project 6: Greene Mechanical Group
- **Tag**: Plumbing & Heating
- **Summary**: Trade website for a Cork-based M&E contractor.
- **Live URL**: https://legendary-douhua-9f04e5.netlify.app
- **Image**: `images/portfolio/greene-mechanical-group.png`

### Project 7: LD Dance Studio
- **Tag**: Dance School
- **Summary**: Bookings, class info, strong hero.
- **Live URL**: https://jolly-narwhal-ef0f00.netlify.app
- **Image**: `images/portfolio/ld-dance-studio.png`

---

## 4. PRICING PACKAGES

### Package 1: Website Only
- **Price**: From €1,200
- **Description**: Perfect for businesses that need a professional online presence.
- **Features**:
  - Custom design
  - Mobile responsive
  - SEO optimised
  - Contact forms
  - Social media links

### Package 2: Website + Booking (Most Popular)
- **Price**: From €2,400
- **Description**: Complete solution for businesses that take appointments or bookings.
- **Features**:
  - Everything in Website Only
  - Real-time booking system
  - Online payments (Stripe)
  - Automated confirmations
  - Calendar sync
  - Customer dashboard
  - Review collection
  - Analytics dashboard

### Add-ons
| Add-on | Price |
|--------|-------|
| Additional Pages | €150 per page |
| Logo Design | €300 |
| Custom Email Inbox | €15/month |
| Advanced SEO | €400 |
| Priority Support | Available |
| Google Maps Integration | API usage billed separately |

---

## 5. BOOKING STACK MODULES

The six integrated modules that power the booking system:

| # | Icon | Module | Description |
|---|------|--------|-------------|
| 1 | Globe | Site | Beautiful, responsive websites |
| 2 | Calendar | Booking | Real-time availability |
| 3 | CreditCard | Payments | Secure online payments |
| 4 | Mail | Confirmations | Automated email & SMS |
| 5 | Star | Reviews | Customer feedback system |
| 6 | BarChart3 | Analytics | Track your growth |

**Icon Library**: Lucide React (https://lucide.dev) - use equivalent SF Symbols for iOS

---

## 6. FORM FIELDS

### Contact Form
| Field | Type | Required | Placeholder |
|-------|------|----------|-------------|
| Name | text | No | "John Smith" |
| Email | email | Yes | "john@example.com" |
| Phone | tel | No | "+353 877403090" |
| Company | text | No | "Your company name" |
| Message | textarea | Yes | "Tell us about your project..." |

### Demo Request Form
| Field | Type | Required | Placeholder/Options |
|-------|------|----------|---------------------|
| Business Name | text | Yes | - |
| Sector | text | Yes | "e.g., CVRT, Dog daycare, Groundworks…" |
| Business Bio | textarea | Yes | "One or two paragraphs about what you do..." |
| Website | url | No | "https://…" |
| Contact Name | text | No | - |
| Contact Email | email | Yes | - |
| Phone | tel | No | - |

### Pricing Estimator Form (3-step wizard)
**Step 1 - Contact Info:**
| Field | Type | Required |
|-------|------|----------|
| Your Name | text | Yes |
| Email | email | Yes |
| Phone | tel | No |

**Step 2 - Business Details:**
| Field | Type | Options |
|-------|------|---------|
| Business Type | select | Dog Daycare, DOE Testing Centre, Dance School, Barber, Gym, Plumber, Other |
| Pages Needed | select | 1-2 pages, 3-5 pages, 6-10 pages, 10+ pages |
| Need booking system? | toggle | Yes / No |

**Step 3 - Add-ons:**
| Add-on | Price |
|--------|-------|
| Logo Design | €300 |
| Custom Email Inbox | €15 |
| Advanced SEO | €400 |

**Pricing Logic:**
- Base price: €1,200 (website only) or €2,400 (with booking)
- Extra pages: (pages - 5) × €150 (if more than 5 pages)
- Add-ons are added to base price
- Display range: estimate to estimate × 1.2

---

## 7. CONTACT INFORMATION

- **Email**: sam@evolvai.ie
- **Phone**: +353 877403090
- **Location**: Cork, Ireland
- **Website**: www.evolvai.ie

---

## 8. KEY MESSAGING

### Taglines
- "Websites and booking systems, live in days not months."
- "Real results for real businesses"
- "See how we've helped businesses like yours go live fast and grow revenue."

### Page Headlines
- **Home**: "Websites and booking systems, live in days not months."
- **Work**: "Real results for real businesses"
- **Pricing**: "Transparent pricing - No hidden fees. Fast turnaround. Outstanding quality."
- **Contact**: "Get in touch - Ready to start your project? We'd love to hear from you."

---

## 9. ANIMATION SPECIFICATIONS

### General Principles
- Use transform/opacity only (GPU-optimized)
- Respect `prefers-reduced-motion`
- Mobile: simplified fade-in transitions
- Desktop: full Framer Motion animations

### Transition Timing
- Standard: 0.3s ease
- Hover states: transform and opacity only
- No animated box-shadows or backdrop-blur on scroll

---

## 10. FILES INCLUDED

```
evolvai-ios-package/
├── EVOLVAI_APP_SPEC.md (this file)
├── images/
│   ├── branding/
│   │   ├── evolvai-full-logo.png
│   │   └── favicon.svg
│   ├── portfolio/
│   │   ├── carrig-wind-farm.png
│   │   ├── riverstick-motors.png
│   │   ├── howliday-inn.png
│   │   ├── riverstick-industries.png
│   │   ├── keane-site-services.png
│   │   ├── greene-mechanical-group.png
│   │   └── ld-dance-studio.png
│   └── icons/
│       ├── dog.svg
│       ├── car.svg
│       ├── dancer.svg
│       ├── shovel.svg
│       ├── excavator.svg
│       └── wrench.svg
```
