# EvolvAi iOS App - Design Guidelines

## Brand Identity

**Purpose**: EvolvAi helps businesses get professional websites and booking systems live in days, not months. The app showcases the company's speed, reliability, and quality work to attract new clients.

**Aesthetic Direction**: **Luxurious/refined** - The app conveys premium quality and professional trust through restrained elegance, subtle animations, and confident use of whitespace. Think "Apple product launch" meets "design agency portfolio."

**Memorable Element**: Ultra-smooth transitions and micro-animations that make every interaction feel effortless and premium - reflecting EvolvAi's promise of making web development feel easy.

## Navigation Architecture

**Root Navigation**: Tab Bar (4 tabs)
- Home (house icon)
- Portfolio (grid icon)
- Get Started (plus icon - center position, highlighted)
- More (menu icon)

**Screen List**:
1. **Home** - Hero message, key stats, process journey, booking stack modules
2. **Portfolio** - Gallery of completed projects with external links
3. **Get Started Hub** - Options for Demo or Pricing
4. **Demo Request Form** - Capture business idea details
5. **Pricing Form** - Interactive estimate questionnaire with real-time pricing
6. **More** - Contact options, about, location info
7. **Project Detail** (modal) - Full project showcase when tapping portfolio item

## Color Palette

### Primary Brand Colors
| Name | Hex Code | Usage |
|------|----------|-------|
| Evo Black | #0A0A0B | Primary background (dark mode) |
| Evo Graphite | #1A1B1F | Card backgrounds, borders |
| Evo Purple | #7A3CF0 | Primary accent, buttons, highlights |
| Evo Blue | #3AA0FF | Secondary accent, links |
| Evo Lilac | #E9E3FF | Light accent |
| Evo Text | #EDEEF2 | Primary text color (dark mode) |

### Light Mode
- Background: #FFFFFF
- Surface: #F8FAFC
- Text: #11181C
- Secondary Text: #64748B

### Dark Mode
- Background: #0A0A0B
- Surface: #1A1B1F
- Text: #EDEEF2
- Secondary Text: #9CA3AF

## Typography

**Font**: System font (SF Pro) for maximum legibility and iOS native feel
- **Hero**: 32pt Bold
- **Title**: 28pt Bold
- **Heading**: 24pt Semibold
- **Subheading**: 20pt Semibold
- **Body**: 16pt Regular
- **Small**: 14pt Regular
- **Caption**: 12pt Medium

## Screen-by-Screen Specifications

### Home Screen
**Purpose**: Immediately communicate EvolvAi's value and build trust
**Layout**:
- Transparent header with EvolvAi logo
- ScrollView with animated content sections
- Hero section: Full logo, tagline, description
- Stats cards: "7 days average" and "100% satisfaction"
- Process journey: 4-step swipeable cards (idea → design → launch → grow)
- Booking stack: 6 integrated modules display

### Portfolio Screen
**Purpose**: Showcase completed projects to build credibility
**Layout**:
- 2-column grid of project cards
- Each card shows: thumbnail image, tag badge, project name
- Tap to open modal with full details and "Visit Website" button
- Pull-to-refresh functionality

### Get Started Hub
**Purpose**: Central entry point for new client interactions
**Layout**:
- Centered icon and welcome message
- Two large action cards:
  - "Generate My Demo" (purple) - opens demo request form
  - "Get Pricing Estimate" (blue) - opens pricing form
- Footer note about no commitment required

### Demo Request Form
**Purpose**: Capture business concept for demo generation
**Fields**:
- Business Name (required)
- Sector (required)
- Business Description (required, multiline)
- Current Website (optional)
- Contact Name
- Email (required)
- Phone (optional)

### Pricing Form
**Purpose**: Interactive price estimator
**Features**:
- Real-time estimate display at top
- Contact info section
- Business type chips
- Page count selection
- Booking system toggle (+€1,200)
- Add-on checkboxes (Logo €300, Email €15/mo, SEO €400)
- Notes field
- Submit button

### More Screen
**Purpose**: Access to contact, about, and app info
**Layout**:
- EvolvAi logo and tagline
- Contact rows (Phone, Email, Website) with one-tap actions
- About section with company description and stats
- Location card
- App version footer

## Visual Design Notes

- All touchable elements have scale + opacity press feedback
- Cards have subtle borders with purple tint
- Form inputs glow purple on focus
- Use FadeInDown/FadeInUp animations for screen entry
- Horizontal scroll with snap for journey cards
- Modal presentations for forms (DemoRequest, Pricing)
- Pull-to-refresh on Portfolio with purple tint

## Spacing System

- xs: 4px
- sm: 8px
- md: 12px
- lg: 16px
- xl: 20px
- 2xl: 24px
- 3xl: 32px
- 4xl: 40px

## Border Radius

- xs: 8px
- sm: 12px
- md: 16px
- lg: 20px
- xl: 24px
- 2xl: 32px
- full: 9999px (pills)
