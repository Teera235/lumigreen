import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import LiveReadings from "@/components/LiveReadings";

export const metadata: Metadata = { title: "ข้อมูลสด LumiGreen" };

export default function LivePage() {
  return (
    <>
      <Header />
      <main className="wrap live">
        <LiveReadings />
      </main>
      <Footer />
    </>
  );
}
