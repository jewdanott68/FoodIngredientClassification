import React from 'react';
import { Link } from 'react-router-dom';
import '../Style/Footer.css';

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-content">

        {/* ===== FAQ ===== */}
        <div className="footer-section">
          <h3>FAQ</h3>
          <ul className="footer-links">
            <li><Link to="/faq/1">วิธีใช้งานเว็บไซต์</Link></li>
            <li><Link to="/faq/2">วิธีอัปโหลดรูปอาหาร</Link></li>
            <li><Link to="/faq/3">วิธีอ่านผลโภชนาการ</Link></li>
            <li><Link to="/faq/5">คำถามที่พบบ่อย</Link></li>
            <li><Link to="/faq/4">นโยบายความเป็นส่วนตัว</Link></li>
            <li><Link to="/faq/6">เงื่อนไขการใช้งาน</Link></li>
          </ul>
        </div>

        {/* ===== ABOUT US ===== */}
        <div className="footer-section">
          <h3>ABOUT US</h3>
          <p className="about-text">
            FOOD5CHECK เป็นระบบ AI วิเคราะห์อาหารจากภาพถ่าย
            เพื่อช่วยให้ผู้ใช้เข้าใจโภชนาการ และเลือกอาหารอย่างเหมาะสม
            ใช้งานง่าย ฟรี และรองรับทุกอุปกรณ์  <br></br>
            <a href="/about">อ่านเพิ่มเติม</a>
          </p>
        </div>

      </div>

      <div className="footer-copyright">
        <p>© 2025 FOOD5CHECK. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
