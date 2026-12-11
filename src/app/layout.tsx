import type { Metadata } from "next";
import Script from "next/script";
import { Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { getSettings } from "@/lib/store";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Zentrix Global Technologies — Innovating Beyond Boundaries",
    template: "%s | Zentrix Global Technologies",
  },
  description:
    "Zentrix Global Technologies empowers businesses and individuals with software development, AI solutions, smart home automation, cloud infrastructure, digital marketing, and IT services.",
  openGraph: {
    title: "Zentrix Global Technologies — Innovating Beyond Boundaries",
    description:
      "Software development, AI solutions, smart home automation, cloud infrastructure, digital marketing, and IT services.",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const settings = await getSettings();

  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${plusJakarta.variable} h-full`}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col antialiased">
        <Script id="gentrix-theme-init" strategy="beforeInteractive">
          {`(function(){try{var t=localStorage.getItem("gentrix-theme");if(t==="light"||t==="dark"){document.documentElement.dataset.theme=t;}else if(window.matchMedia("(prefers-color-scheme: light)").matches){document.documentElement.dataset.theme="light";}else{document.documentElement.dataset.theme="dark";}}catch(e){}})();`}
        </Script>
        <ThemeProvider>
          <Navbar />
          <main className="flex-1 pt-[80px] sm:pt-[90px]">{children}</main>
          <Footer settings={settings} />
        </ThemeProvider>
      </body>
    </html>
  );
}
