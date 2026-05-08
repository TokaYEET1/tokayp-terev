import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tokay Péter EV. | Társasházkezelés és Facility Management Győr",
  description:
    "Átlátható, felelős és műszaki szemléletű ingatlankezelés Győrben társasházaknak és vállalati létesítményeknek.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="hu">
      <body>{children}</body>
    </html>
  );
}
