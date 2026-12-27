import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SavingsCalculator from "@/components/SavingsCalculator";
import Simulator from "@/components/Simulator";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Simulator>
          <h1>เอาแดดบนหลังคา ลงมาถึงโต๊ะเรียน</h1>
          <p>
            LumiGreen คือท่อนำแสงที่ทำจากกระป๋องใช้แล้ว <span className="keep">วันไหนเมฆมา</span> LED จะเติมส่วนที่ขาดให้ครบ 500 lux
          </p>
        </Simulator>

        <section id="parts" className="wrap split">
          <h2>ท่อหนึ่งชุดมีอะไรบ้าง</h2>
          <div>
            <dl className="parts">
              <div>
                <dt>โดมรับแสง</dt>
                <dd>ขึ้นรูปจากขวดน้ำ PET รีไซเคิล กันฝนและรับแดดจากหลายมุม</dd>
              </div>
              <div>
                <dt>ท่อสะท้อนแสง</dt>
                <dd>กระป๋องอะลูมิเนียม 56 ใบ ตัดแล้วต่อเป็นท่อ ผิวด้านในสะท้อนแสงลงมา</dd>
              </div>
              <div>
                <dt>ข้องอ 30 องศา</dt>
                <dd>หักแนวท่อเพื่อลดความร้อนที่ลงมาตรงๆ แต่แสงยังสะท้อนผ่านได้</dd>
              </div>
              <div>
                <dt>LED และเซนเซอร์</dt>
                <dd>LDR อ่านแสงในห้อง ESP32 คุม LED ด้วย PID ให้แสงรวมอยู่ที่ 500 lux</dd>
              </div>
              <div>
                <dt>โซลาร์เซลล์และแบตเตอรี่</dt>
                <dd>จ่ายไฟให้ชุดควบคุมและ LED</dd>
              </div>
            </dl>

            <h3>ต้นทุนต่อชุด</h3>
            <table>
              <tbody>
                <tr><td>ดิฟฟิวเซอร์และโคมสะท้อนแสง</td><td>1,800</td></tr>
                <tr><td>ESP32 เซนเซอร์ โซลาร์เซลล์ แบตเตอรี่</td><td>3,000</td></tr>
                <tr><td>ค่าแรงติดตั้ง</td><td>900</td></tr>
                <tr><td>ค่าพัฒนาซอฟต์แวร์</td><td>5,000</td></tr>
              </tbody>
              <tfoot>
                <tr><td>รวมประมาณ (บาท)</td><td>11,000</td></tr>
              </tfoot>
            </table>
            <p className="note">ค่าซอฟต์แวร์เกือบครึ่งหนึ่งของราคา ยิ่งทำหลายชุด ส่วนนี้ยิ่งเฉลี่ยลง</p>
          </div>
        </section>

        <section id="results" className="wrap split">
          <h2>ลองใช้จริงสี่ชุดที่ มจธ.</h2>
          <div>
            <p className="lead">
              ติดตั้งในห้องขนาด 16 ตร.ม. เก็บข้อมูล 90 วัน แสงเฉลี่ยอยู่ที่ 487 lux จากเป้าหมาย 500
            </p>
            <table>
              <caption>อ่านจากเซนเซอร์</caption>
              <tbody>
                <tr><td>เวลาที่แสงอยู่ในช่วง ±10% ของเป้าหมาย</td><td>94.3%</td></tr>
                <tr><td>LED ทำงานเฉลี่ย</td><td>38%</td></tr>
                <tr><td>ความสม่ำเสมอของแสงในห้อง</td><td>0.578</td></tr>
                <tr><td>เวลาทำงานรวม</td><td>1,040 ชม.</td></tr>
              </tbody>
            </table>
            <table>
              <caption>คำนวณเทียบกับหลอด 120 W เดิม รวมสี่ชุด 65 วันทำการ</caption>
              <tbody>
                <tr><td>ไฟที่ประหยัดได้</td><td>427 kWh</td></tr>
                <tr><td>ค่าไฟที่ลดลง</td><td>1,793 บาท</td></tr>
                <tr><td>CO₂ ที่ลดลง</td><td>213 กก.</td></tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="savings" className="wrap">
          <h2>ถ้าเป็นห้องของคุณ</h2>
          <p className="lead">ค่าเริ่มต้นมาจากห้องทดสอบ ปรับให้ตรงกับห้องที่จะติดได้เลย</p>
          <SavingsCalculator />
        </section>
      </main>
      <Footer />
    </>
  );
}
