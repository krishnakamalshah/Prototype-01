# TEMPLATE 01 - ELITE SOLO DENTIST SYSTEM

Production-ready Next.js App Router template for high-conversion solo dentist websites.

## Stack

- Next.js (App Router, TypeScript)
- Tailwind CSS
- Firebase Firestore (`appointments` collection)
- Vercel deployment ready

## Single-File Content Architecture

All clinic content is controlled by:

- `data/clinic-data.json`

Every section reads from this JSON. Update this file to fully customize the website.

## Page Structure (in order)

1. Sticky Header
2. Hero
3. Trust Bar
4. About the Doctor
5. Services
6. Before and After Smile Gallery
7. Why Choose Us
8. Testimonials (text + video)
9. Appointment Booking
10. Contact and Location
11. Footer

## Key Files

- `app/layout.tsx` - fonts, metadata, global styles
- `app/page.tsx` - page composition + LocalBusiness schema
- `components/Header.tsx`
- `components/Hero.tsx`
- `components/TrustBar.tsx`
- `components/AboutDoctor.tsx`
- `components/Services.tsx`
- `components/SmileGallery.tsx`
- `components/WhyChooseUs.tsx`
- `components/Testimonials.tsx`
- `components/AppointmentSection.tsx`
- `components/Contact.tsx`
- `components/Footer.tsx`
- `lib/firebase.ts`
- `data/clinic-data.json`

## Customize via JSON

Edit `data/clinic-data.json` sections:

- `clinic` - name, city, phone, whatsapp, logo, hero image, address, map embed
- `seo` - title, description, keywords, site URL, OG image
- `navigation` - header/menu links
- `hero` - H1 template, subheadline, trust line, CTAs, badges
- `stats` - trust metrics bar
- `doctor` - profile and bio
- `services` - services cards + appointment dropdown
- `gallery` - before/after images and CTA
- `whyChooseUs` - trust cards
- `testimonials` - reviews and YouTube embeds
- `appointment` - section text, labels, Firestore collection, messages
- `contact` - section labels
- `footer` - titles, CTA labels, copyright template
- `socialLinks` - footer social links
- `ui` - shared UI labels (header/about/services/gallery)

## Firebase Setup

1. Copy env template:

```bash
cp .env.example .env.local
```

2. Add Firebase web app values in `.env.local`:

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

3. In Firebase Console:

- Enable Firestore Database
- Configure rules as required

Form submissions are saved to:

- `appointment.collectionName` (default: `appointments`)

## Run Locally

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Push to GitHub/GitLab/Bitbucket
2. Import project in Vercel
3. Add Firebase env vars in Vercel Project Settings
4. Deploy

## SEO and Performance

- Dynamic metadata from JSON
- Open Graph tags from JSON
- LocalBusiness schema included
- Single H1, semantic H2 section headings
- Next.js `Image` usage across sections
- Lightweight design (no heavy animation libraries)

