import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { SmoothScroll } from "@/components/animations/SmoothScroll";

export const metadata: Metadata = {
  title: "KOVA — Precision Acoustic Instruments",
  description:
    "Beyond the Ordinary. Architectural sound instruments engineered from solid billet aluminum and titanium.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F5F5F3] text-[#111111] antialiased">
        <StoreProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </StoreProvider>
      </body>
    </html>
  );
}
