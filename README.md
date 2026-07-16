# Ember & Spice — Modern Nigerian Restaurant Website

> **A portfolio-quality, richly animated multi-page restaurant website built with React, Vite, Tailwind CSS, and Framer Motion.**

---

## 🚀 At a Glance

| Attribute | Details |
|-----------|---------|
| **Tech Stack** | React 19 + Vite 8, Tailwind CSS v4, Framer Motion, React Router, Lucide Icons |
| **Pages (6)** | Home, Menu, Gallery, Our Story, Reservations, Contact |
| **Signature Feature** | Chef's Pick spotlight card — a recurring signature element across pages |
| **Reservation Flow** | WhatsApp deep link with pre-filled reservation details + animated confirmation |
| **No Backend** | Fully static/demo — ready to deploy to any static host |
| **Mobile** | Fully responsive, mobile-first, touch-optimized |
| **Performance** | ~450KB JS (138KB gzipped), ~62KB CSS (10KB gzipped) |

---

## 📸 What It Looks Like

The site uses a dark editorial design system with:
- **Cormorant Garamond** (display headlines) + **DM Sans** (body) + **Caveat** (accent script)
- A midnight blue / ember orange / teal palette — warm but unexpected
- Grain overlay texture, custom cursor dot, scroll-triggered animations, Ken Burns hero effects
- Editorial layout with asymmetric sections, overlapping elements, and horizontal scroll strips

---

## ✨ Features

### Home Page
- Full-viewport cinematic hero with staggered text animations and a floating Ken Burns background
- Chef's Pick spotlight card with parallax image and chef story
- Menu preview grid (4 featured dishes)
- Asymmetric "Our Story" section with overlapping image + backdrop-blur text card
- Horizontal scroll testimonials carousel with snap scrolling
- Gallery teaser with offset polaroid-style grid
- Location and reservation CTA strip

### Menu Page
- 5 categories (Starters, Mains, Grills, Desserts, Drinks) — 6 dishes each = **30 dishes total**
- Category filter buttons with sticky scrollable bar
- Alternating left/right dish card layout with hover micro-interactions
- Chef's Pick banner at the top
- Category headers with full-bleed image bands

### Gallery Page
- Masonry grid with varying aspect ratios and subtle rotation (polaroid feel)
- Category filter pills (interior, food, kitchen, drinks)
- Full-screen lightbox with prev/next navigation and filmstrip thumbnails

### About Page
- Parallax founder portrait with floating text
- Horizontal scroll values strip
- Animated vertical timeline (2019–2024) with alternating left/right milestones

### Reservations Page
- Form with inline validation: name, phone, date, time, party size
- WhatsApp deep link generation with pre-filled reservation message
- Animated confirmation with spring checkmark + Copy Details fallback
- Private dining callout with WhatsApp inquiry link

### Contact Page
- Address, phone, email, hours with icon blocks
- Embedded Google Maps (grayscale filter)
- Social links (Instagram, Twitter, Facebook) with hover colors
- "Getting Here" parking/landmark note
- Direct WhatsApp chat button

---

## 🛠 How to Use This in Real Life

### 1. Clone and Run

```bash
git clone https://github.com/YOUR_USERNAME/ember-and-spice.git
cd ember-and-spice
npm install
npm run dev
```

### 2. Customise the Data

All restaurant content lives in a single file: **`src/data/restaurantConfig.js`**

Change these values to match your real restaurant:

- **`restaurant.name`** — Your restaurant name
- **`restaurant.phone` / `restaurant.whatsappPhone`** — Your WhatsApp number (include country code, no +)
- **`restaurant.email`** — Your contact email
- **`restaurant.address`** — Your physical address
- **`restaurant.hours`** — Your opening hours
- **`restaurant.social`** — Your social media links
- **`restaurant.story.founder`** — Your chef/owner name
- **`restaurant.story.bio`** — Your restaurant story
- **`chefsPick`** — Your signature dish (name, description, story, image, price)
- **`menuCategories`** — Full menu with categories, dishes, prices, descriptions, tags, and images
- **`galleryImages`** — Your photo gallery (12+ images)
- **`testimonials`** — Customer reviews

### 3. Swap the Images

Replace all Unsplash URLs in `restaurantConfig.js` with your own photography. The site uses these image sources:

| Section | Where to change |
|---------|----------------|
| Hero backgrounds | `pages/Home.jsx`, `pages/Menu.jsx`, etc. — look for `heroImage` consts |
| Dish photos | `restaurantConfig.js` — each dish has an `image` field |
| Gallery | `restaurantConfig.js` — `galleryImages` array |
| Story/Category bands | `restaurantConfig.js` — `storyImage`, `imageBand` fields |

### 4. Brand It

- **Colors**: Edit the Tailwind theme tokens in `src/styles/index.css` (search for `@theme`)
- **Fonts**: Update Google Fonts link in `index.html` and the `--font-*` variables in `index.css`
- **Logo**: Replace the favicon in `public/`

### 5. Deploy

```bash
npm run build
```

The `dist/` folder is ready to deploy to:

- **Vercel** — `npx vercel --prod`
- **Netlify** — Drag and drop `dist/` or connect your repo
- **Cloudflare Pages** — Connect your Git repo
- **Render** — Connect your Git repo
- **Any static host** — Upload the `dist/` folder

### 6. Make It Live (Real Ordering)

This is a **static demo** — reservations go through WhatsApp links. To add real ordering:

- **Option A (Easiest)**: Keep the WhatsApp flow. Just update the phone number. Every reservation generates a pre-filled WhatsApp message that your staff receives instantly. No backend, no costs.
- **Option B**: Connect to a restaurant booking API (7Rooms, OpenTable, Resy) via their embed widget or API.
- **Option C**: Add a lightweight backend (Next.js API routes, Supabase, or Firebase) to store reservations and send confirmation emails.

---

## 📁 Project Structure

```
src/
├── App.jsx                    # Router setup
├── main.jsx                   # Entry point
├── styles/
│   └── index.css              # Tailwind theme + design tokens
├── data/
│   ├── restaurantConfig.js    # All content in one file
│   └── motion.js              # Framer Motion animation variants
├── components/
│   ├── Header.jsx             # Transparent navbar + mobile overlay
│   ├── Footer.jsx             # Newsletter + multi-column footer
│   ├── Layout.jsx             # Custom cursor + page transitions
│   ├── ChefsPickCard.jsx      # Signature dish spotlight
│   ├── DishCard.jsx           # Alternating dish row card
│   ├── MenuCategory.jsx       # Category header + dish list
│   ├── GalleryGrid.jsx        # Masonry grid + lightbox
│   ├── ReservationForm.jsx    # Form → WhatsApp confirmation
│   ├── BrandIcons.jsx          # Custom SVG social icons
│   └── ScrollToTop.jsx        # Route change scroll reset
├── pages/
│   ├── Home.jsx               # Landing page
│   ├── Menu.jsx               # Full menu with filters
│   ├── Gallery.jsx            # Photo gallery
│   ├── About.jsx              # Our story / timeline
│   ├── Reservations.jsx       # Booking form
│   └── Contact.jsx            # Location / contact info
└── hooks/
    └── useScrollAnimation.js  # Intersection Observer hook
```

---

## 💼 Sales Pitch: Why Pay for This?

**To a restaurant owner:**

> "Your website is your front door. Before a customer ever tastes your food, they see your website. A generic template says "we are just like everyone else." Ember & Spice is not a template — it is a custom digital experience built to make people hungry.
>
> Every element is designed around one goal: **make the visitor book a table.** The moment they land, the hero hits them with atmosphere. The Chef's Pick tells them a story. The menu makes their mouth water. The gallery shows them the vibe. And before they can talk themselves out of it, the reservation button takes them straight to WhatsApp to book.
>
> This is not a Squarespace theme they will see on fifty other restaurant sites. It is a bespoke, animation-rich, mobile-first web experience built with modern technology. It loads fast, looks expensive, and converts visitors into diners."

**Key selling points for a real client:**

| Benefit | Why It Matters |
|---------|----------------|
| **Single-file content** | Change your entire menu in one place — no digging through code |
| **WhatsApp reservations** | No booking fees, no commission, no backend — messages come straight to your phone |
| **30 dishes + 5 categories** | Enough room for a full menu out of the box |
| **Photo gallery** | 12 images across 4 categories with lightbox — sell the experience |
| **Chef's Pick spotlight** | A signature element that gives your restaurant a memorable identity |
| **Mobile-first** | Over 70% of restaurant searches happen on phones — this site is built for that |
| **Fast loading** | Under 150KB gzipped — loads in under 2 seconds even on slow networks |
| **No monthly fees** | Free to host on Vercel / Netlify / Cloudflare. No subscription. No per-order fees. |
| **Easy to update** | Change dishes, prices, hours, photos, or story anytime — no developer needed for simple edits |

---

## 📄 License

MIT — use it for any project, personal or commercial. If you build something great with it, I would love to see it.

---

*Built with React, Vite, Tailwind CSS, Framer Motion, and a lot of love for good food.*

