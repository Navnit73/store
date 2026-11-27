# macnestt.com

Multi-product site for Macnestt's Mac apps. Built with Next.js 16 (App Router), Tailwind CSS v4 and MongoDB, with Dodo Payments for checkout. The design system comes from mymacstorage.com.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Copy `.env.example` to `.env.local` and fill it in.

## Content (Markdown)

Every page body lives in `content/` as Markdown with YAML front matter:

| File | URL |
| --- | --- |
| `content/apps/<slug>.md` | `/apps/<slug>` (unlimited apps; copy `content/apps/_template.md`) |
| `content/docs/<app>/<doc>.md` | `/apps/<app>/docs/<doc>`, also listed under `/docs` |
| `content/blog/<slug>.md` | `/blog/<slug>`, `/blog/rss.xml` |
| `content/pages/<slug>.md` | `/<slug>` (about, contact, privacy, terms, refund-policy…) |
| `content/faq.md` | `/faq` |

Files starting with `_` are ignored. Files with `draft: true` appear only in `npm run dev`.

## Add a paid app

1. Create the product in Dodo Payments with license keys turned on, and set any fixed local prices.
2. Copy `content/apps/_template.md` to `content/apps/<slug>.md`. Copy the Dodo prices into `pricing.prices`.
3. Set `checkout.productEnv` to the name of a new env variable, e.g. `DODO_PRODUCT_ID_<SLUG>=pdt_...`, and add that variable to `.env.local` and to your host.
4. Deploy. The sitemap, app grid, footer, JSON-LD and OG image update on their own.

## Payments

- `GET /api/checkout?app=<slug>` creates a Dodo checkout session for that app's product, saves an `orders` row and redirects to Dodo.
- `POST /api/webhooks/dodo` verifies the signature, stores each event once in `webhook_events`, and updates the order (paid, failed, cancelled, then fulfilled when the licence key is issued). Subscribe it to `payment.succeeded`, `payment.failed`, `payment.cancelled`, `entitlement_grant.created` and `entitlement_grant.delivered`.
- `GET /api/geo` returns the visitor's country. `<Price prices={…} />` uses it to show that app's local price.

## Branding

All names, the domain, the support email, the refund window and the navigation are in `src/config/brand.ts`. The colour tokens (lime-600/700 and greys only, no shadows) are in `src/app/globals.css`.

## MongoDB collections

`orders`, `webhook_events`, `logs` (expire after 90 days) and `subscribers` (the email sign-up form).
