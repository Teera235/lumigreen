import Link from "next/link";

export default function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="wordmark">
        LumiGreen
      </Link>
      <nav aria-label="เมนูหลัก">
        <Link href="/#parts">ส่วนประกอบ</Link>
        <Link href="/#results">ผลทดสอบ</Link>
        <Link href="/#savings">คำนวณ</Link>
        <Link href="/live">ข้อมูลสด</Link>
      </nav>
    </header>
  );
}
