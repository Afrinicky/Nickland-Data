import type { Metadata } from "next";
import { Inter, Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nickland — Affordable Data Bundles",
  description:
    "Buy MTN, Telecel, and AirtelTigo data bundles in seconds. Pay once, get your bundle.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable}`}>
      <body>
        {/* Theme is applied client-side via the toggle; default is dark. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('nickland-theme');if(t==='light'){document.documentElement.classList.add('light')}}catch(e){}`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
