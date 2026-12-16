import type { Metadata } from "next";
import localFont from "next/font/local";
import { reviewing } from "@/lib/content";
import { siteName } from "@/lib/site-config";
import { SiteHeader } from "@/components/layout/navigation";
import { SiteFooter } from "@/components/layout/sections";
import "./globals.css";

const body = localFont({
  src: "./fonts/dm-sans-latin-wght-normal.woff2",
  variable: "--dm",
  weight: "100 900",
});
const condensed = localFont({
  src: "./fonts/barlow-condensed-latin-700-normal.woff2",
  variable: "--barlow",
  weight: "700",
});

export const metadata: Metadata = {
  title: siteName,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={`${body.variable} ${condensed.variable}`}>
      <body id="start">
        <a className="skip" href="#main">
          Skip to content
        </a>
        {reviewing && (
          <aside className="bg-secondary py-2">
            <p className="wrap text-sm">
              <strong>Private preview</strong> · This independent community
              guide is a proposal. Club participation has yet to be agreed.
            </p>
          </aside>
        )}
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
