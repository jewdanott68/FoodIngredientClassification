import React from "react";
import { useNavigate } from "react-router-dom";
import "../Style/Nutrition.css";

const Protein = () => {
  const navigate = useNavigate();

  const faqData = {
    title: "🥩 หมู่ 1 โปรตีน (Protein)",
    subtitle: "ความรู้ด้านโภชนาการเกี่ยวกับโปรตีน (อ้างอิง Harvard T.H. Chan)",
    items: [
      {
        q: "โปรตีนคืออะไร และมีบทบาททางชีวภาพอย่างไร?",
        a: "โปรตีนเป็นสารอาหารหลักที่มีบทบาทสำคัญต่อโครงสร้างและการทำงานของร่างกาย ประกอบด้วยกรดอะมิโนซึ่งเป็นหน่วยย่อยที่จำเป็นต่อการสร้างกล้ามเนื้อ เซลล์ เอนไซม์ ฮอร์โมน และระบบภูมิคุ้มกัน ร่างกายไม่สามารถเก็บโปรตีนสำรองได้เหมือนคาร์โบไฮเดรตหรือไขมัน จึงจำเป็นต้องได้รับโปรตีนอย่างสม่ำเสมอจากอาหาร"
      },
      {
        q: "แนวคิดสำคัญเกี่ยวกับโปรตีนจาก Harvard คืออะไร?",
        a: "Harvard เน้นว่า “คุณภาพของโปรตีน” สำคัญกว่าปริมาณ โดยโปรตีนจากพืช ปลา และถั่ว มีความสัมพันธ์กับความเสี่ยงโรคหัวใจและโรคเรื้อรังที่ต่ำกว่า ขณะที่การบริโภคเนื้อแดงและเนื้อแปรรูปในปริมาณสูงสัมพันธ์กับความเสี่ยงโรคหัวใจ เบาหวานชนิดที่ 2 และมะเร็งบางชนิด"
      },
      {
        q: "โปรตีนส่งผลต่อสุขภาพอย่างไร?",
        a: "โปรตีนช่วยส่งเสริมการซ่อมแซมและคงมวลกล้ามเนื้อ ช่วยควบคุมความอิ่มและการจัดการน้ำหนัก มีผลต่อการทำงานของระบบภูมิคุ้มกัน และแหล่งโปรตีนที่เหมาะสมช่วยลดการอักเสบเรื้อรัง"
      },
      {
        q: "ตัวอย่างแหล่งโปรตีนที่แนะนำมีอะไรบ้าง?",
        a: "ปลาและอาหารทะเล, ถั่ว เมล็ดพืช และพืชตระกูลถั่ว, ไข่ และเนื้อสัตว์ไม่ติดมัน (ควรจำกัดปริมาณ)"
      }
    ]
  };

  return (
    <div className="faq-container">
      <h1 className="faq-title">{faqData.title}</h1>
      <p className="faq-subtitle">{faqData.subtitle}</p>

      {faqData.items.map((item, index) => (
        <section className="faq-item" key={index}>
          <h3>{item.q}</h3>
          <p>{item.a}</p>
        </section>
      ))}

      <p className="faq-reference">
        อ้างอิง: https://nutritionsource.hsph.harvard.edu/what-should-you-eat/vegetables-and-fruits/
      </p>

      {/* ✅ ปุ่มอยู่ล่างจริง เพราะ JSX อยู่ล่าง */}
      <div className="back-history-btn-wrapper">
        <button
          className="back-history-btn"
          onClick={() => navigate(-1)}
        >
          ← กลับไปหน้าก่อนหน้า
        </button>
      </div>
    </div>
  );
};

export default Protein;
