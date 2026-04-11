// HomePage.js
import React, { useEffect } from 'react';
import '../Style/HomePage.css';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();

  const handleAnalyzeClick = () => {
    navigate('/analyze');
  };

  /* 🪄 เพิ่ม useEffect สำหรับ Scroll Animation */
  useEffect(() => {
    const fadeElems = document.querySelectorAll('.fade-up');

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show'); // แสดง animation
          } else {
            entry.target.classList.remove('show'); // เอาออกถ้าเลื่อนออก (เพื่อให้เล่นซ้ำได้)
          }
        });
      },
      { threshold: 0.2 } // มองเห็น 20% ของ element ก็เริ่มแอนิเมชัน
    );

    fadeElems.forEach((el) => observer.observe(el));
    return () => fadeElems.forEach((el) => observer.unobserve(el));
  }, []);

  return (
    <div className="homepage-container">
      {/* ส่วนรูปภาพเต็มจอ */}
      <div className="image-section">
        <img src="/imageCard/food1.png" alt="อาหารเพื่อสุขภาพ" />
        <button className="cta-button" onClick={handleAnalyzeClick}>
          ทดลองใช้งานเลย!
        </button>
      </div>

      {/* ส่วนข้อความอยู่ข้างล่าง */}
      {/* 🔹 เพิ่ม class "fade-up" เพื่อให้ใช้ animation */}
      {/* ====== ABOUT TOP SECTION ====== */}
      <div className="about-section fade-up">
        <h1>ระบบ FOOD5CHECK วิเคราะห์อาหารของคุณ</h1>
      </div>

      {/* ====== FEATURE SECTION ====== */}
      <div className="feature-section fade-up">

        {/* 1. วิเคราะห์โภชนาการ */}
        <div className="feature-card">
          <img src="/imageCard/chatbot.png" alt="วิเคราะห์โภชนาการ" />
          <h3>วิเคราะห์ภาพอาหารด้วย AI</h3>
          <p>ประมวลผลจากภาพถ่ายอาหารและจัดหมวดหมู่ตามหลักโภชนาการ 5 หมู่อย่างแม่นยำ</p>
        </div>

        {/* 2. สุขภาพและพฤติกรรมการกิน */}
        <div className="feature-card">
          <img src="/imageCard/nutrition.png" alt="สุขภาพ" />
          <h3>จำแนกหมวดหมู่อาหาร 5 หมู่โดยอัตโนมัติ</h3>
          <p>ช่วยให้ผู้ใช้รู้ว่าอาหารแต่ละมื้อมีสารอาหารครบถ้วนหรือไม่ และขาดหมวดไหนอยู่</p>
        </div>

        {/* 3. ข้อมูลหมวดอาหาร */}
        <div className="feature-card">
          <img src="/imageCard/wellness.png" alt="โภชนาการ" />
          <h3>ข้อมูลตามหลักโภชนาการพื้นฐาน</h3>
          <p>ข้อมูลโภชนาการตามหลักโภชนาการพื้นฐาน
            แสดงหมวดอาหารและสารอาหารหลักจากวัตถุดิบที่ตรวจพบ
            เพื่อช่วยให้ผู้ใช้เข้าใจภาพรวมทางโภชนาการ</p>
        </div>

        {/* 4. รองรับทุกอุปกรณ์ */}
        <div className="feature-card">
          <img src="/imageCard/devices.png" alt="อุปกรณ์" />
          <h3>ใช้งานได้ทุกอุปกรณ์</h3>
          <p>รองรับการใช้งานผ่านเว็บเบราว์เซอร์บนอุปกรณ์หลากหลาย</p>
        </div>

        {/* 5. ระบบแนะนำอัตโนมัติ */}
        <div className="feature-card">
          <img src="/imageCard/analytics.png" alt="คำแนะนำ" />
          <h3>สรุปผลการกินผ่านแดชบอร์ดโภชนาการ</h3>
          <p>สรุปผลการกินผ่านแดชบอร์ดโภชนาการ
            แสดงแนวโน้มหมวดอาหารที่ผู้ใช้รับประทานบ่อย
            เพื่อสะท้อนพฤติกรรมการกินในช่วงเวลาที่เลือก</p>
        </div>

        {/* 6. สุขภาพดีระยะยาว */}
        <div className="feature-card">
          <img src="/imageCard/healthcare.png" alt="สุขภาพดี" />
          <h3>สนับสนุนสุขภาพอย่างยั่งยืน</h3>
          <p>สนับสนุนสุขภาพอย่างยั่งยืน
            โดยช่วยให้ผู้ใช้ตระหนักถึงพฤติกรรมการกินของตนเอง
            และปรับสมดุลอาหารในชีวิตประจำวัน</p>
        </div>

      </div>



      {/* อาหาร 5 หมู่ */}
      <div className="text-section">

        {/* หัวข้อใหญ่ */}
        <h1 className="section-title">อาหาร 5 หมู่</h1>

        <div className="food-grid">

          <div className="food-card fade-up">
            <img src="/imageCard/protein.jpg" alt="โปรตีน" />
            <h2>หมู่ 1 โปรตีน</h2>
            <p>
              โปรตีนช่วยซ่อมแซมส่วนที่สึกหรอและเสริมสร้างกล้ามเนื้อให้แข็งแรง <br></br>
              เช่น: เนื้อปลา ไข่ เต้าหู้ เนื้อสัตว์ ถั่วต่าง ๆ
            </p>
          </div>

          <div className="food-card fade-up">
            <img src="/imageCard/carb.jpg" alt="คาร์โบไฮเดรต" />
            <h2>หมู่ 2 คาร์โบไฮเดรต</h2>
            <p>
              เป็นแหล่งพลังงานหลักของร่างกาย ช่วยให้ทำกิจกรรมได้ตลอดวัน <br></br>
              เช่น: ข้าว ขนมปัง เส้นก๋วยเตี๋ยว มันฝรั่ง ธัญพืช
            </p>
          </div>

          <div className="food-card fade-up">
            <img src="/imageCard/vegetable.jpg" alt="ผัก" />
            <h2>หมู่ 3 ผัก</h2>
            <p>
              ผักให้วิตามินและแร่ธาตุสำคัญ ช่วยให้ระบบต่าง ๆ ทำงานได้ดี <br></br>
              เช่น: บรอกโคลี แครอท คะน้า ผักกาด แตงกวา
            </p>
          </div>

          <div className="food-card fade-up">
            <img src="/imageCard/fruit.jpg" alt="ผลไม้" />
            <h2>หมู่ 4 ผลไม้</h2>
            <p>
              ผลไม้มีวิตามิน ไฟเบอร์ และสารต้านอนุมูลอิสระ ช่วยเสริมภูมิคุ้มกัน <br></br>
              เช่น: กล้วย ส้ม แอปเปิล แตงโม องุ่น
            </p>
          </div>

          <div className="food-card fade-up">
            <img src="/imageCard/fat.jpg" alt="ไขมัน" />
            <h2>หมู่ 5 ไขมัน</h2>
            <p>
              ไขมันช่วยดูดซึมวิตามิน ปกป้องอวัยวะ และให้พลังงานสำรอง <br></br>
              เช่น: อะโวคาโด ถั่ว น้ำมันมะกอก ปลาแซลมอน กะทิ
            </p>
          </div>

        </div>
      </div>

      {/* ========== วิธีการใช้งานเว็บไซต์ ========== */}
      <div className="howto-container fade-up">

        {/* ==== รูปด้านซ้าย ==== */}
        <div className="howto-left">
          <img src="/imageCard/financial.png" alt="how to use" className="howto-image" />
        </div>

        {/* ==== ข้อความด้านขวา ==== */}
        <div className="howto-right">
          <h1 className="howto-title">วิธีการใช้งาน</h1>

          <div className="howto-step">
            <div className="step-number">1.</div>
            <p>อัปโหลดภาพอาหารจากมือถือ หรือถ่ายภาพใหม่ให้ระบบประมวลผล</p>
          </div>

          <div className="howto-step">
            <div className="step-number">2.</div>
            <p>ระบบ AI ตรวจจับอาหารและวิเคราะห์หมวดหมู่ 5 หมู่อัตโนมัติ</p>
          </div>

          <div className="howto-step">
            <div className="step-number">3.</div>
            <p>ดูผลโภชนาการ เช่น โปรตีน คาร์บ ผัก ผลไม้ และไขมัน</p>
          </div>

          <div className="howto-step">
            <div className="step-number">4.</div>
            <p>รับคำแนะนำอาหารที่เหมาะสม เพื่อสุขภาพที่ดีขึ้นในแต่ละวัน</p>
          </div>
        </div>

      </div>


    </div>
  );
};

export default HomePage;
