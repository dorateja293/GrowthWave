# GrowthWave Digital Studio - Product Requirements Document

## Original Problem Statement
Build a modern, high-trust, conversion-focused startup website for a digital web studio.

**Brand**: GrowthWave  
**Tagline**: Building Digital Foundations for Growth

**Purpose**: Provide all-in-one digital solutions for branding, marketing, design, and web development.

**Target Audience**:
- Education institutions (schools, colleges, coaching centers)
- Small and medium businesses
- Founders and administrators who value trust, clarity, and professionalism

## User Personas

### Primary Persona: Educational Institution Administrator
- **Name**: Rajesh Kumar (School Principal)
- **Goals**: Establish professional online presence for school
- **Pain Points**: Limited budget, needs trustworthy partner, wants quick turnaround
- **Needs**: Clear pricing, portfolio examples, direct communication

### Secondary Persona: Small Business Owner
- **Name**: Priya Sharma (Founder, TechStart Solutions)
- **Goals**: Modernize business website to attract more clients
- **Pain Points**: Previous agencies were expensive and slow
- **Needs**: Affordable pricing, responsive design, SEO-friendly

## Core Requirements (Static)

### Design System
- **Color Scheme**: 
  - Background: Near-black (#0B0B0B / rgb(17,17,19))
  - Primary accent: Neon green (#B4F000 / rgb(218,255,1))
  - Text: White (#FFFFFF), Muted gray (#A1A1AA)
  - Borders: Dark gray (#1F1F1F / rgb(63,63,63))

- **Typography**: Inter font family (400, 500, 600, 700, 900 weights)
- **Border Radius**: 8px, 12px, 16px, 20px (system)
- **Spacing**: 8px, 16px, 24px, 32px, 48px, 64px scale

### Technical Stack
- Frontend: React 19.0.0
- Styling: Tailwind CSS
- UI Components: Shadcn UI (Accordion, Card, Button, Toast)
- Icons: Lucide React
- Backend: FastAPI (for future integration)
- Database: MongoDB (for future integration)

### Contact Information
- Email: hello.growthwave@gmail.com
- Phone/WhatsApp: +91 9346524691
- Location: India

## What's Been Implemented (Phase 1 - February 2, 2026)

### ✅ Frontend - Complete Landing Page

#### 1. Header/Navigation
- Fixed header with scroll effect
- Logo with neon green accent
- Navigation menu: Home, About, Services, Work, Contact
- Primary CTA button: "Get Started"
- Mobile-responsive hamburger menu

#### 2. Hero Section
- Bold headline: "Amplifying Your Digital Presence"
- "Digital" highlighted in neon green
- Descriptive subtext
- Two CTA buttons: "Get Started" & "View Work"
- Professional hero image (laptop mockup)
- Gradient glow effects

#### 3. Trust/Clients Section
- "Trusted by education institutions and growing businesses"
- 4 client category icons: Education, Business, Startups, Coaching
- Hover effects on cards

#### 4. About/Value Section
- Headline with neon green "Digital Experiences"
- Team collaboration image
- 4 value proposition cards: Clarity, Usability, Performance, Trust
- Border accent effect on image

#### 5. Stats Section
- 4 stat cards with neon green numbers:
  - 50+ Projects Delivered
  - 99% Client Satisfaction
  - 7-10 Days Average Delivery
  - 1:1 Direct Communication
- Dark background section

#### 6. Services Section
- Accordion component with 5 services
- Neon green icons for each service
- Smooth expand/collapse animation
- Services:
  1. Website Design & Development
  2. Education Institution Websites
  3. Business Websites
  4. Website Redesign & Fixes
  5. Mobile-Friendly & Responsive Design

#### 7. Process Section
- 4-step process with numbered badges
- Arrow connectors between steps (desktop)
- Steps: Discover → Design → Develop → Deliver
- Neon green number badges

#### 8. Portfolio/Work Section
- 3 project cards in grid layout
- "Demo Project" tags
- Project images:
  - Education Website Demo
  - Business Website Demo
  - Landing Page Demo
- Hover effects with scale animation

#### 9. Why Choose Us Section
- 5 reasons with neon green checkmarks
- Card hover effects
- Clear value propositions

#### 10. Testimonials Section
- 3 testimonial cards
- 5-star ratings with neon green stars
- Client names and roles
- Sample testimonials from education and business clients

#### 11. FAQ Section
- Accordion with 5 common questions
- Smooth expand/collapse animation
- Questions cover: timeline, education focus, redesign, maintenance, getting started

#### 12. Final CTA Section
- Large gradient card with neon green border
- Headline: "Ready to Upgrade Your Digital Presence?"
- Subtext: "Free consultation • No obligation"
- Primary CTA button

#### 13. Footer/Contact Section
- Contact form (frontend only):
  - Name, Email, Message fields
  - "Send Message" button with neon green styling
  - Success toast notification on submit
- Contact information display:
  - Email with icon
  - Phone/WhatsApp with icon
  - Location with icon
- Brand description
- Copyright and legal links

#### 14. WhatsApp Floating Button
- Fixed position bottom-right
- WhatsApp green color (#25D366)
- Click opens WhatsApp with pre-filled message
- Hover tooltip: "Chat with us"
- Pulse animation effect

### Mock Data Structure
- All content stored in `/app/frontend/src/data/mock.js`
- Includes: hero, trust, about, stats, services, process, portfolio, testimonials, FAQs, contact

### Design Implementation
- Dark theme foundation (neon-dark-kit)
- Neon green used sparingly for maximum impact
- Generous spacing and clean layouts
- Subtle hover effects and micro-animations
- Smooth scroll behavior
- Custom scrollbar styling
- Mobile-first responsive design

## Prioritized Backlog

### P0 Features (Critical)
- [ ] Backend API for contact form submission
- [ ] Email notification system (SendGrid/AWS SES)
- [ ] Store inquiries in MongoDB
- [ ] Form validation and error handling
- [ ] Rate limiting for form submissions

### P1 Features (High Priority)
- [ ] Google Analytics integration
- [ ] SEO optimization (meta tags, structured data)
- [ ] Performance optimization (lazy loading images)
- [ ] Real client testimonials
- [ ] Actual portfolio project case studies
- [ ] Blog/Resources section

### P2 Features (Nice to Have)
- [ ] CMS integration for easy content updates
- [ ] Multi-language support
- [ ] Live chat integration
- [ ] Newsletter subscription
- [ ] Social media feed integration
- [ ] Client dashboard for project tracking

## API Contracts (Future Implementation)

### Contact Form Submission
```
POST /api/contact
Request:
{
  "name": "string",
  "email": "string",
  "message": "string"
}

Response:
{
  "success": true,
  "message": "Thank you for your inquiry! We'll get back to you within 24 hours.",
  "inquiry_id": "string"
}
```

### Newsletter Subscription (Future)
```
POST /api/newsletter
Request:
{
  "email": "string"
}

Response:
{
  "success": true,
  "message": "Successfully subscribed!"
}
```

## Next Tasks

### Immediate (Next Session)
1. Set up backend API endpoints
2. Configure email service (SendGrid/AWS SES)
3. Create MongoDB schema for contact inquiries
4. Integrate contact form with backend
5. Test end-to-end form submission flow

### Short-term
1. Add Google Analytics tracking
2. Optimize images (WebP format)
3. Implement SEO best practices
4. Add loading states for form submission
5. Create admin panel for viewing inquiries

### Long-term
1. Gather real client testimonials
2. Create detailed case studies
3. Build blog section for content marketing
4. Implement A/B testing for CTAs
5. Add conversion tracking and optimization

## Success Metrics

### Current Phase (Frontend)
- ✅ All 13 sections implemented
- ✅ Mobile responsive
- ✅ Dark theme with neon green accents
- ✅ Interactive elements (accordions, forms, buttons)
- ✅ Professional images integrated
- ✅ WhatsApp integration

### Future Metrics to Track
- Contact form conversion rate (target: >5%)
- Page load time (target: <3 seconds)
- Mobile traffic (expected: 60%+)
- WhatsApp click-through rate
- Time on page (target: >2 minutes)
- Bounce rate (target: <40%)

## Technical Notes

### Dependencies
- React 19.0.0
- Lucide React (icons)
- Shadcn UI components
- Tailwind CSS
- Sonner (toast notifications)

### File Structure
```
/app/frontend/src/
├── components/
│   ├── Header.jsx
│   ├── Hero.jsx
│   ├── TrustSection.jsx
│   ├── AboutSection.jsx
│   ├── StatsSection.jsx
│   ├── ServicesSection.jsx
│   ├── ProcessSection.jsx
│   ├── PortfolioSection.jsx
│   ├── WhyChooseSection.jsx
│   ├── TestimonialsSection.jsx
│   ├── FAQSection.jsx
│   ├── CTASection.jsx
│   ├── Footer.jsx
│   ├── WhatsAppButton.jsx
│   └── ui/ (Shadcn components)
├── data/
│   └── mock.js
├── App.js
├── App.css
└── index.css
```

### Known Issues
- [ ] None currently

### Future Enhancements
- Add page transitions
- Implement parallax scrolling effects
- Add more micro-animations
- Create video background option for hero
- Add pricing calculator
- Implement chatbot for automated responses

---

**Last Updated**: February 2, 2026  
**Current Phase**: Frontend Complete (Phase 1)  
**Next Phase**: Backend Development (Phase 2)
