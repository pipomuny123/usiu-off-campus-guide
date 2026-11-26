import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "USIU Off-Campus Guide",
  description: "A student-powered guide to places, services and everyday life around USIU-Africa and Nairobi.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
