import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CircleCheck } from "lucide-react";
import { AppIcon } from "@/components/app-icon";
import { PageShell } from "@/components/page-shell";
import { brand } from "@/config/brand";
import { getApp, getDocs } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Thanks for your purchase",
  description: "Your download link and licence key are on their way to your inbox.",
  path: "/checkout/success",
  noindex: true,
});

// Dodo sends the buyer here after checkout. The redirect proves nothing, so this page only says what happens next;
// Dodo emails the receipt, download and licence key once the payment is confirmed.
export default async function CheckoutSuccessPage({ searchParams }: PageProps<"/checkout/success">) {
  const slug = (await searchParams).app;
  const app = typeof slug === "string" ? getApp(slug) : null;
  const name = app?.name ?? "your app";
  const docs = app ? getDocs(app.slug) : [];
  const install = docs.find((d) => /install|getting-started/.test(d.slug)) ?? docs[0];

  return (
    <PageShell>
      <div className="px-5 pt-28 pb-16 sm:px-8 lg:px-10 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-lime-600 text-white">
            <CircleCheck className="size-7" />
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-balance sm:text-5xl">Thanks for buying {name}!</h1>
          <p className="mt-4 text-lg text-pretty text-gray-500">Your download link and licence key are on their way to your inbox.</p>
        </div>

        <div className="mx-auto mt-12 max-w-2xl rounded-3xl bg-gray-100 p-6 sm:p-8">
          {app && (
            <div className="mb-6 flex items-center gap-3 border-b border-gray-200 pb-6">
              <AppIcon name={app.name} icon={app.icon} size="sm" />
              <p className="font-semibold">{app.name}</p>
            </div>
          )}
          <h2 className="text-xl font-bold tracking-tight">What happens next</h2>
          <ol className="mt-4 list-decimal space-y-3 pl-5 leading-relaxed text-gray-700 marker:font-semibold marker:text-lime-700">
            <li>Look for an email from Dodo Payments on behalf of {brand.name}. It usually arrives within a minute.</li>
            <li>Download {name} from the link in that email and drag it into Applications.</li>
            <li>Open the app and paste your licence key when it asks.</li>
          </ol>
          {install && app && (
            <p className="mt-6">
              <Link
                href={`/apps/${app.slug}/docs/${install.slug}`}
                className="group inline-flex items-center gap-1.5 font-medium text-lime-700 underline-offset-4 hover:underline"
              >
                Read the installation guide
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </p>
          )}
          <h2 className="mt-8 text-xl font-bold tracking-tight">No email yet?</h2>
          <p className="mt-3 leading-relaxed text-gray-700">
            Check your spam or promotions folder. If it hasn&rsquo;t arrived after 10 minutes, email{" "}
            <a href={`mailto:${brand.supportEmail}`} className="font-medium text-lime-700 underline-offset-4 hover:underline">
              {brand.supportEmail}
            </a>{" "}
            from the address you paid with and we&rsquo;ll send it again.
          </p>
        </div>
      </div>
    </PageShell>
  );
}
