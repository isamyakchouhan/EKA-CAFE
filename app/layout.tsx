import type { Metadata, Viewport } from "next";
import { Playfair_Display, Manrope } from "next/font/google";
import "./globals.css";
import BookingProvider from "@/components/Booking";

const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://eka-cafe.example.com"),
  title: "EKA Café — Good Coffee. Great Conversations. Bhilai",
  description:
    "EKA is a cozy, premium café on Green Valley Road, Junwani Road, Bhilai — slow sips, great food and conversations worth staying for.",
  keywords: [
    "EKA",
    "EKA Café",
    "café Bhilai",
    "coffee shop Bhilai",
    "Junwani Road café",
    "best café in Bhilai",
  ],
  openGraph: {
    title: "EKA Café — Good Coffee. Great Conversations.",
    description: "Your cozy café destination in Bhilai, Chhattisgarh.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#20170f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    /* suppressHydrationWarning lets the tiny inline progress-script add a "js"
       class to <html> WITHOUT React treating it as a mismatch. Without this,
       hydration fails and every client-side feature (reveal animations, the
       Book-a-Table modal) stops working. */
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${display.variable} ${sans.variable} bg-cream text-espresso antialiased`}>
        {/* Marks the document as having JavaScript *before* first paint so the
            scroll-reveal animations (.reveal) only hide content when JS is able to
            reveal it again. If JS ever fails to load, all sections stay fully visible. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js");`,
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-2.5 focus:text-cream"
        >
          Skip to content
        </a>
        <BookingProvider>{children}</BookingProvider>
      </body>
    </html>
  );
}