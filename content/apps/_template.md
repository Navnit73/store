---
# Copy this file to content/apps/<slug>.md (no leading underscore) to add an app at /apps/<slug>.
# Files starting with _ are ignored. Only `name`, `tagline` and pricing.prices.US (for paid apps) are required.
name: My New App
tagline: One sentence that says what it does.
description: Two sentences for search results and cards.
category: Productivity
icon: /apps/my-new-app.png        # optional; put the file in /public/apps. Without it a monogram tile is drawn.
# ogImage: /og/my-new-app.jpg     # optional 1200×630 social preview image; falls back to generated opengraph-image.
version: "1.0"
requirements: macOS 14 Sonoma or later
architectures: [Apple silicon, Intel]
size: 8 MB
released: 2026-12-01
updated: 2026-12-01
featured: false
order: 10                         # lower comes first
status: available                 # or coming-soon (shows an email sign-up instead of Buy)
draft: true                       # drafts show in `npm run dev` only

pricing:
  type: one-time                  # or free (then set checkout.downloadUrl)
  note: One-time payment
  perks: [Every feature, Free updates, No subscription]
  prices:
    US: { currency: USD, amount: 9.99, text: "$9.99" }
    IN: { currency: INR, amount: 399, text: "₹399" }

checkout:
  productId: pdt_...       # live-mode product ID from Dodo
  # testProductId: pdt_... # test-mode product ID, used when DODO_PAYMENTS_ENVIRONMENT is not live_mode
  # downloadUrl: https://...              # free apps only

highlights: [First highlight, Second highlight]
features:
  - { title: Feature, icon: sparkles, body: What it does. }   # icon = any lucide.dev icon name
screenshots:
  - { src: /apps/my-new-app-1.png, alt: Main window, width: 1440, height: 900 }
faqs:
  - { q: A question?, a: The answer. }
seo:
  title: null
  description: null
  keywords: []
---

Long-form overview in Markdown. Use `##` headings.
