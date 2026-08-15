# Universal Professional Services Website — Sales Demo

A premium, reusable website demo built to impress **any** project-based
local professional business — Interior Designers, Architects, Associates,
Contractors, Consultants, and similar. The design is intentionally
industry-neutral: nothing on the page locks it into one category.

## 1. Run it locally

Needs [Node.js](https://nodejs.org) 18+.

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## 2. One file controls everything

```
src/data/business.js
```

Every editable value — name, category, tagline, contact details, services,
projects, gallery images, before/after images, testimonials, FAQs — lives
here. Update this file and the whole site updates; no component needs to
change.

Fields marked `[VERIFY ...]` or `[BUSINESS NAME]` / `[DEMO PROJECT NAME]`
are placeholders — replace them with the real business's confirmed details
before showing this to a client as final.

## 3. Sections included

Hero → Intro/About → Services (interactive selector) → Featured Work
(filterable editorial project grid) → Gallery (masonry) → Before/After
(drag-to-compare slider) → Our Approach → Why Choose Us → Process
(timeline) → Cinematic full-width CTA → Testimonials → What Matters To Us
→ FAQ → Contact + Enquiry Form → Footer.

Plus: loading screen, custom cursor (desktop), sticky nav with mobile
menu, floating WhatsApp button, mobile sticky CTA bar.

## 4. Images

All photography is placeholder imagery from Unsplash, chosen to look
industry-neutral (general architecture/interior/workspace shots) — **not**
real photos of any business's actual work. Swap `services`, `projects`,
`gallery`, and `beforeAfter` image URLs in `business.js` for real
photography once available.

## 5. Adapting for a specific business

Nothing needs to be redesigned per industry. Just update `business.js`:
- Set `name`, `category`, `tagline`, contact details
- Replace the 6 `services` entries with what the business actually offers
- Replace `projects` with real project names/categories/images once
  available (or leave as demo placeholders for the sales pitch)
- Replace `testimonials` only with real client quotes — never fabricate

## 6. Tech stack

React 18 + Vite + Tailwind CSS + Framer Motion + Lucide React. No Next.js.

## 7. Before going live

- Replace every placeholder in `src/data/business.js`
- Wire `EnquiryForm.jsx`'s `handleSubmit` to a real endpoint
- Swap all placeholder imagery for real photography
- Add real testimonials and confirm the Google Maps link
