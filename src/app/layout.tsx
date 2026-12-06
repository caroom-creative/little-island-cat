import type { Metadata } from "next";
import { Noto_Sans_TC, Nunito } from "next/font/google";
import { Shell } from "@/components/shell";
import "./globals.css";

const noto = Noto_Sans_TC({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

const nunito = Nunito({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://littleislandcat.com"),
  title: {
    default: "繁字貓島 · Little Island Cat",
    template: "%s · 繁字貓島",
  },
  description: "跟小島貓學繁體書面語：象形卡通、粵拼、英文、粵語朗讀、米字格寫字。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-Hant-HK"
      className={`${noto.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
