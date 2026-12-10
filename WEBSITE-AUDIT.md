# NuruLife Website Audit & Rebuild Notes

## Executive summary
The source repository contained a substantial multi-page static website and strong mission-led content. Its key weakness was not a lack of ideas, but fragmentation: two different generations of the site coexisted, repeated HTML and inline page styles made updates difficult, and some public-facing details were placeholders. The rebuild consolidates the experience into one maintainable React application with a coherent editorial design language.

## Source-site findings

### Strengths
- Clear, differentiated mission: Kenyan Christian media plus creative development.
- Rich content across productions, fellowship, services, support, and organizational story.
- Recognizable maroon, orange, and deep-blue palette.
- Strong calls to action and multiple participation pathways.
- Existing attention to responsive behavior and interaction.

### Structural issues
- Nine static HTML pages repeated navigation, footer, newsletter, and interface patterns.
- Large quantities of page-specific inline CSS increased maintenance cost and visual drift.
- `nuru.html` represented a competing earlier site version with different content and contact details.
- Emoji and runtime icon replacement created inconsistent rendering and unnecessary DOM manipulation.
- Navigation, contact information, and page completeness varied by route.
- `contact.html` contained placeholder phone and domain information.
- Donation content implied a transaction journey without a verified payment integration.
- Custom cursor, loader, typewriter, tilt, and multiple animation layers competed for attention and reduced accessibility.

### Content and UX issues
- The home page attempted to present too many sections at once, weakening hierarchy.
- Production status, upcoming dates, and fundraising language require ongoing editorial governance.
- Several claims and roadmap items were future-facing; the rebuild labels these as status or roadmap rather than accomplished facts.
- Contact pathways needed one canonical address and clearer expectations.
- Cards were visually similar across unrelated content types, reducing scanability.

## Rebuild strategy

### Information architecture
- Home: proposition, pathways, selected work, values, fellowship invitation.
- About: origin, foundational beliefs, vision and mission.
- Productions: focused, status-led production slate.
- Fellowship: programme proposition, disciplines, journey and interest pathway.
- Services: capabilities, process and project enquiry.
- Journal: editorial and conversation entry points.
- Contact: direct, accessible enquiry form that prepares an email.
- Support: transparent support categories and verified-details request.

### Design system
- Deep navy establishes cinematic authority.
- Orange provides light, energy and primary action emphasis.
- Wine connects the updated system to the original brand.
- Cream and paper surfaces add warmth and editorial sophistication.
- Manrope headings and DM Sans body text create a modern, legible hierarchy.
- Lucide icons replace emoji and runtime icon substitution.
- Reusable spacing, cards, buttons, status pills, section headers, and layout primitives ensure consistency.

### Technical improvements
- React component architecture with shared header, footer, button, section, hero, and card components.
- React Router for eight coherent routes.
- Centralized content data for navigation, values, services, productions, and journal items.
- Responsive breakpoints for desktop, tablet, and mobile.
- Reduced-motion support.
- Semantic headings, navigation labels, form labels, and accessible button text.
- No fake payment behavior; support enquiries request verified instructions.
- No placeholder phone number or unverified domain.
- Production build and ESLint validation included.

## Recommended next steps before launch
1. Confirm production titles, dates, status labels, team biographies, and programme dates with NuruLife leadership.
2. Replace speculative social URLs with verified channel URLs if handles differ.
3. Connect the contact form to a production endpoint such as Formspree, Resend, or a serverless function.
4. Add real, licensed production stills and team photography with descriptive alt text.
5. Add privacy, cookie, and terms pages based on applicable Kenyan law and actual data practices.
6. Configure a verified payment provider only after financial and legal review.
7. Add analytics with consent controls and define measurable conversion events.
8. Add a CMS if non-technical contributors will update productions and journal entries.

## Validation
- ESLint: passed.
- Vite production build: passed.
- Routes: Home, About, Productions, Fellowship, Services, Journal, Contact, Support.
- Responsive CSS: desktop, tablet, and mobile breakpoints included.
