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
1. **Home** - Hero message, key stats, process journey
2. **Portfolio** - Gallery of completed projects with external links
3. **Get Started Hub** - Options for Demo or Pricing
4. **Demo Request Form** - Capture business idea details
5. **Pricing Form** - Interactive estimate questionnaire
6. **More** - Contact options, about, social links
7. **Project Detail** (modal) - Full project showcase when tapping portfolio item

## Color Palette

**Primary**: #6366F1 (Indigo) - Professional, trustworthy, modern
**Primary Dark**: #4F46E5 (Deeper indigo for dark mode)
**Background**: #FFFFFF (Light) / #0F172A (Dark)
**Surface**: #F8FAFC (Light) / #1E293B (Dark)
**Text Primary**: #0F172A (Light) / #F1F5F9 (Dark)
**Text Secondary**: #64748B
**Success**: #10B981 (For stats and positive messaging)
**Accent**: #F59E0B (Warm orange for CTAs)

## Typography

**Font**: System font (SF Pro) for maximum legibility and iOS native feel
- **Hero**: 32pt Bold
- **Title**: 24pt Semibold
- **Heading**: 20pt Semibold
- **Body**: 16pt Regular
- **Caption**: 14pt Regular
- **Small**: 12pt Medium

## Screen-by-Screen Specifications

### Home Screen
**Purpose**: Immediately communicate EvolvAi's value and build trust
**Layout**:
- Transparent header with EvolvAi logo (left), no buttons
- ScrollView root with top inset: Spacing.xl, bottom inset: tabBarHeight + Spacing.xl
- Hero section: Logo, tagline "Websites and Booking Systems, Now in Days Not Months"
- Stats cards: "7 days average" and "100% satisfaction" in horizontal scroll with subtle shadows
- Process journey: 4-step swipeable cards showing idea→design→launch→grow
**Components**: Logo image, stat cards (with icons), swipeable card carousel
**Animation**: Fade-in on mount, parallax scroll on stats section

### Portfolio Screen
**Purpose**: Showcase completed projects to build credibility
**Layout**:
- Default header with title "Our Work"
- FlatList root with top inset: Spacing.xl, bottom inset: tabBarHeight + Spacing.xl
- Grid of 2 columns, cards with project emoji, name, category, and thumbnail
- Tap card to open Project Detail modal
**Components**: Project cards with images and text overlays
**Empty State**: "No projects yet" with illustration (empty-portfolio.png)

### Get Started Hub
**Purpose**: Central entry point for new client interactions
**Layout**:
- Default header with title "Get Started"
- Non-scrollable centered view with top/bottom insets: Spacing.xl + respective safe areas
- Two large option cards: "Generate My Demo" (primary color) and "Get Pricing Estimate" (accent color)
- Each card has icon, title, and brief description
**Components**: Large touchable cards with subtle shadows and press feedback
**Navigation**: Tap cards push to respective forms

### Demo Request Form
**Purpose**: Capture business concept for demo generation
**Layout**:
- Default header with title "Request Demo", left: back button, right: none
- ScrollView form with top inset: Spacing.xl, bottom inset: tabBarHeight + Spacing.xl
- Fields: Name, Email, Business Name, Business Description (multiline), Phone (optional)
- Submit button below form (full-width, accent color, floating shadow)
**Components**: Text inputs with floating labels, large submit button
**Validation**: All fields except Phone required before submit enables

### Pricing Form
**Purpose**: Gather requirements for accurate pricing estimate
**Layout**:
- Default header with title "Get Estimate", left: back button
- ScrollView form with same insets as Demo form
- Fields: Name, Email, Business Type (picker), Features Needed (checkboxes), Budget Range (segmented control), Additional Notes
- Submit button below form
**Components**: Text inputs, picker, checkboxes, segmented control, submit button

### More Screen
**Purpose**: Access to contact, about, and secondary info
**Layout**:
- Default header with title "More"
- ScrollView with top inset: Spacing.xl, bottom inset: tabBarHeight + Spacing.xl
- Sections: Contact (Call, Email, Website links), About EvolvAi, Social Media, App Version
**Components**: List items with icons (phone, mail, globe), one-tap actions using system linking

### Project Detail Modal (Native Modal)
**Purpose**: Full showcase of a portfolio project
**Layout**:
- Custom transparent header with close button (top right)
- ScrollView with top inset: headerHeight + Spacing.xl, bottom: Spacing.xl + insets.bottom
- Large project image at top, project name, category tag, description, "Visit Site" button
**Components**: Hero image, text blocks, external link button

## Assets to Generate

**icon.png**: EvolvAi logo icon only (1024x1024) - Used as app icon on device home screen
**splash-icon.png**: EvolvAi full logo (400x400) - Shown during app launch
**empty-portfolio.png**: Minimal illustration of empty gallery/grid - Used on Portfolio screen when no projects exist
**stat-timer.png**: Simple stopwatch/clock icon - Used on Home screen for "7 days average" stat
**stat-check.png**: Simple checkmark/badge icon - Used on Home screen for "100% satisfaction" stat
**process-*.png** (4 images): Simple illustrations for each process step (idea, design, launch, grow) - Used in Home screen journey carousel

## Visual Design Notes

- All touchable elements have 0.7 opacity press state
- Tab bar items scale to 0.95 on press
- Form inputs have subtle border glow (#6366F1, 0.3 opacity) on focus
- Cards have subtle shadow: offset (0, 2), opacity 0.1, radius 4
- Screen transitions use native iOS slide animation
- Floating action buttons (submit) use shadow: offset (0, 2), opacity 0.10, radius 2