import type { Metadata, Viewport } from "next";
import "@fontsource/gloock";
import "@fontsource-variable/schibsted-grotesk";
import "./globals.css";

const title = "BlueKoi: Swim upstream.";
const description = "BlueKoi makes websites with their own way of moving.";

export const metadata: Metadata = {
  title,
  description,
  icons: { icon: "/logo.jpeg" },
  openGraph: { title, description, type: "website" },
};
export const viewport: Viewport = { themeColor: "#1438b8", viewportFit: "cover" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
