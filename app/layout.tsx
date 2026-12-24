import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { Header, Footer } from "@/components/chrome";
import { profile, nav } from "@/lib/portfolio";
import "./globals.css";

const inter = localFont({
  src: "./fonts/Inter.woff2",
  weight: "100 900",
  variable: "--sans",
});
const beni = localFont({
  src: "./fonts/BeniBold.woff2",
  weight: "700",
  variable: "--display",
});
export const metadata: Metadata = {
  title: {
    default: profile.name + " · " + profile.title,
    template: "%s · " + profile.name,
  },
  description: profile.description,
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={[
        inter.variable,
        beni.variable,
        "scroll-pt-7.5 motion-safe:scroll-smooth",
      ].join(" ")}
    >
      <body
        id="top"
        className="bg-white font-sans text-[16px] leading-[25px] font-normal tracking-[-0.2px] text-body antialiased selection:bg-[#ffd4dc] selection:text-[#111] has-[dialog[open]]:overflow-hidden has-[main>[data-project]]:[&>header]:hidden has-[main>[data-project]]:[&>footer]:hidden [&_button]:cursor-pointer [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-3 [&_:focus-visible]:outline-accent motion-reduce:[&_*]:transition-none"
      >
        <a
          className="fixed -top-[100px] left-5 z-20 bg-[#111] p-2.5 text-white focus:top-2.5 print:hidden"
          href="#main"
        >
          {nav.skip}
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
