import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://leadagent.vercel.app"),
  title: {
    default: "LeadAgent | AI Follow-Up Agent for Dental Clinics",
    template: "%s | LeadAgent",
  },
  description:
    "LeadAgent replies to new dental patient inquiries instantly, qualifies leads, follows up automatically, and helps clinics book more appointments.",
  applicationName: "LeadAgent",
  keywords: [
    "AI dental lead follow-up",
    "dental clinic leads",
    "appointment booking automation",
    "dental AI assistant",
    "LeadAgent",
  ],
  authors: [{ name: "LeadAgent" }],
  creator: "LeadAgent",
  openGraph: {
    title: "LeadAgent | Stop Losing Dental Leads",
    description:
      "An AI follow-up agent built for dental clinics that replies instantly, qualifies new inquiries, and helps book more appointments.",
    url: "https://leadagent.vercel.app",
    siteName: "LeadAgent",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "LeadAgent | AI Follow-Up Agent for Dental Clinics",
    description:
      "Reply faster, recover missed leads, and book more dental appointments with LeadAgent.",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full bg-white text-slate-950">
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                try {
                  var saved = window.localStorage.getItem('leadagent-theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  var theme = saved || (prefersDark ? 'dark' : 'light');
                  document.documentElement.classList.toggle('dark', theme === 'dark');
                  document.documentElement.style.colorScheme = theme;
                } catch (_) {}
              })();
            `,
          }}
        />
        {children}
      </body>
    </html>
  );
}
