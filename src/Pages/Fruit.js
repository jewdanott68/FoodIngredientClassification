import React from "react";
import { useNavigate } from "react-router-dom";
import "../Style/Nutrition.css";

const Fruit = () => {
  const navigate = useNavigate();

  const faqData = {
    title: "🍉 หมู่ 4 ผลไม้ (Fruits)",
    subtitle: "ความรู้ด้านโภชนาการเกี่ยวกับผลไม้ (อ้างอิง Harvard T.H. Chan)",
    items: [
      {
        q: "ผลไม้มีบทบาททางโภชนาการอย่างไร?",
        a: "ผลไม้เป็นแหล่งวิตามิน แร่ธาตุ ใยอาหาร และสารต้านอนุมูลอิสระ มีบทบาทสำคัญในการลดการอักเสบและเสริมภูมิคุ้มกัน"
      },
      {
        q: "แนวคิดสำคัญจาก Harvard เกี่ยวกับผลไม้คืออะไร?",
        a: "Harvard เน้นว่าผลไม้ทั้งผลให้ประโยชน์มากกว่าน้ำผลไม้ เนื่องจากมีใยอาหารและส่งผลต่อระดับน้ำตาลในเลือดน้อยกว่า"
      },
      {
        q: "ผลไม้ส่งผลต่อสุขภาพอย่างไร?",
        a: "ช่วยลดความเสี่ยงโรคหัวใจและหลอดเลือด ควบคุมน้ำหนัก เสริมสุขภาพระบบภูมิคุ้มกัน และลดการอักเสบในร่างกาย"
      },
      {
        q: "ตัวอย่างผลไม้ที่แนะนำมีอะไรบ้าง?",
        a: "แอปเปิล, ส้ม, กล้วย และเบอร์รี"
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
          กลับไปหน้าก่อนหน้า
        </button>
      </div>
    </div>
  );
};

export default Fruit;
