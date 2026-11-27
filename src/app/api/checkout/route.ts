import { userAgent, type NextRequest } from "next/server";
import type { CheckoutSessionBillingAddress } from "dodopayments/resources/checkout-sessions";
import { absoluteUrl } from "@/config/brand";
import { getApp, productIdFor } from "@/lib/content";
import { collection } from "@/lib/db";
import { dodo } from "@/lib/dodo";
import { logger } from "@/lib/logger";
import { countryFromHeaders, hasOwnPrice } from "@/lib/pricing";

const log = logger("checkout");

/**
 * Every Buy button links here as /api/checkout?app=<slug>. Starts a fresh Dodo checkout for that app's product, saves
 * it as an order and sends the buyer to it. The product ID comes from the server (the env var the app's Markdown
 * names), never from the request.
 */
export async function GET(request: NextRequest) {
  const slug = request.nextUrl.searchParams.get("app") ?? "";
  const app = getApp(slug);
  if (!app) return Response.redirect(absoluteUrl("/apps"), 303);
  const appUrl = absoluteUrl(`/apps/${app.slug}`);

  // Crawlers would otherwise open a Dodo session on every pass.
  if (userAgent(request).isBot) return Response.redirect(`${appUrl}#pricing`, 303);
  if (app.status !== "available") return Response.redirect(appUrl, 303);
  if (app.pricing.type === "free") return Response.redirect(app.downloadUrl ?? appUrl, 303);

  const productId = productIdFor(app);
  if (!productId) {
    await log.error("App has no Dodo product ID", { app: app.slug, productEnv: app.productEnv });
    return new Response("Checkout is not available right now.", { status: 503 });
  }

  // Tell Dodo the same country the page priced for, so the checkout charges the amount the buyer was shown.
  const country = countryFromHeaders(request.headers);

  try {
    const session = await dodo().checkoutSessions.create({
      product_cart: [{ product_id: productId, quantity: 1 }],
      return_url: absoluteUrl(`/checkout/success?app=${encodeURIComponent(app.slug)}`),
      ...(hasOwnPrice(app.pricing.prices, country) && {
        billing_address: { country: country as CheckoutSessionBillingAddress["country"] },
      }),
      metadata: { app: app.slug },
    });
    if (!session.checkout_url) throw new Error("Dodo returned no checkout_url");

    // The webhook upserts the order from the payment too, so a failed write here shouldn't stop the buyer paying.
    try {
      const now = new Date();
      await (await collection("orders")).insertOne({
        checkoutSessionId: session.session_id,
        appSlug: app.slug,
        productId,
        status: "checkout_created",
        country,
        createdAt: now,
        updatedAt: now,
      });
      await log.info("Checkout session created", { checkoutSessionId: session.session_id, app: app.slug });
    } catch (error) {
      await log.error("Saving the order failed", { checkoutSessionId: session.session_id, error });
    }

    return Response.redirect(session.checkout_url, 303);
  } catch (error) {
    await log.error("Checkout failed", { error, app: app.slug });
    return new Response("Checkout is not available right now. Please try again in a minute.", { status: 502 });
  }
}
