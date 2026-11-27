import type { ReactNode } from "react";
import { JsonLd } from "./json-ld";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

/** Header, main and footer around every public page, plus the page's JSON-LD graph. */
export function PageShell({ graph, children, className = "" }: { graph?: object[]; children: ReactNode; className?: string }) {
  return (
    <>
      {graph && <JsonLd graph={graph} />}
      <SiteHeader />
      <main id="main" className={`flex flex-1 flex-col ${className}`}>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
