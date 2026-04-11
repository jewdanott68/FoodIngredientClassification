import React from "react";
import { useNavigate } from "react-router-dom";
import "../Style/Nutrition.css";

const Fat = () => {
  const navigate = useNavigate();

  const faqData = {
    title: "🧀 หมู่ที่ 5 ไขมัน (Fats)",
    subtitle: "ความรู้ด้านโภชนาการเกี่ยวกับไขมัน (อ้างอิง Harvard T.H. Chan)",
    items: [
      {
        q: "ไขมันมีบทบาททางชีวภาพอย่างไร?",
        a: "ไขมันเป็นแหล่งพลังงานสำคัญและจำเป็นต่อการดูดซึมวิตามินที่ละลายในไขมัน (A, D, E, K) รวมถึงการทำงานของสมองและระบบประสาท"
      },
      {
        q: "แนวคิดสำคัญจาก Harvard เกี่ยวกับไขมันคืออะไร?",
        a: "Harvard ชี้ว่าไขมันไม่ใช่ศัตรูของสุขภาพ แต่ชนิดของไขมันมีความสำคัญ โดยไขมันไม่อิ่มตัวมีผลดีต่อหัวใจ"
      },
      {
        q: "ไขมันส่งผลต่อสุขภาพอย่างไร?",
        a: "ช่วยส่งเสริมสุขภาพหัวใจ มีบทบาทต่อสมองและระบบประสาท และช่วยควบคุมการอักเสบ ขณะที่ไขมันคุณภาพต่ำเพิ่มความเสี่ยงโรคเรื้อรัง"
      },
      {
        q: "ตัวอย่างแหล่งไขมันที่แนะนำมีอะไรบ้าง?",
        a: "น้ำมันมะกอก, อะโวคาโด, ถั่วและเมล็ดพืช และปลาไขมันสูง"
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

export default Fat;
