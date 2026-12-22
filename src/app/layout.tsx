import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import localFont from "next/font/local";
import { Providers } from "@/lib/services/providers";

import "./globals.css";

const iranSans = localFont({
  variable: "--font-iran-sans",
  display: "swap",
  src: [
    { path: "../../public/fonts/IRANSansX-UltraLight.woff2", weight: "200" },
    { path: "../../public/fonts/IRANSansX-Light.woff2", weight: "300" },
    { path: "../../public/fonts/IRANSansX-Regular.woff2", weight: "400" },
    { path: "../../public/fonts/IRANSansX-Medium.woff2", weight: "500" },
    { path: "../../public/fonts/IRANSansX-DemiBold.woff2", weight: "600" },
    { path: "../../public/fonts/IRANSansX-Bold.woff2", weight: "700" },
    { path: "../../public/fonts/IRANSansX-ExtraBold.woff2", weight: "800" },
    { path: "../../public/fonts/IRANSansX-Black.woff2", weight: "900" },
  ],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jira clone",
  description: "jira clone , project management app",
  icons: {
    icon: "/jira.webp",
  },
  openGraph: {
    title: "jira clone",
    description: "created by marziye monshizade",
    url: "jira.clone.ir",
    siteName: "jira-clone for management project",
    type: "website",
    locale: "fa-IR",
    images: [
      {
        url: "/jira.webp",
        alt: "Test Alt",
      },
    ],
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("color-theme");var validThemes=["blue","orange","green","violet"];if(!t||validThemes.indexOf(t)===-1){t="blue";}document.documentElement.setAttribute("data-theme",t);var m=localStorage.getItem("theme-mode");if(m!=="light"&&m!=="dark"&&m!=="system"){m="light";}var isDark=m==="dark"||(m==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);document.documentElement.classList.toggle("dark",isDark);}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      suppressHydrationWarning
      className={`${iranSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="flex min-h-full flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
