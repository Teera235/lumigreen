import type { Metadata, Viewport } from "next";
import "@fontsource/bai-jamjuree/400.css";
import "@fontsource/bai-jamjuree/500.css";
import "@fontsource/bai-jamjuree/600.css";
import "@fontsource/bai-jamjuree/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "LumiGreen ท่อแสงจากกระป๋องใช้แล้ว",
  description:
    "ท่อนำแสงแดดจากหลังคาลงห้องเรียน ทำจากกระป๋องอะลูมิเนียม 56 ใบ มี LED เติมแสงให้คงที่ที่ 500 lux",
  manifest: "/manifest.json",
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
