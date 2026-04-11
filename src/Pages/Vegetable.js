import React from "react";
import { useNavigate } from "react-router-dom";
import "../Style/Nutrition.css";

const Vegetable = () => {
  const navigate = useNavigate();

  const faqData = {
    title: "🥬 หมู่ 3 ผัก (Vegetables)",
    subtitle: "ความรู้ด้านโภชนาการเกี่ยวกับผัก (อ้างอิง Harvard T.H. Chan)",
    items: [
      {
        q: "ผักมีบทบาททางโภชนาการอย่างไร?",
        a: "ผักเป็นแหล่งวิตามิน แร่ธาตุ สารพฤกษเคมี และใยอาหาร มีบทบาทในการป้องกันโรคและส่งเสริมสุขภาพโดยรวม ผักมีพลังงานต่ำแต่มีความหนาแน่นของสารอาหารสูง"
      },
      {
        q: "แนวคิดสำคัญจาก Harvard เกี่ยวกับการกินผักคืออะไร?",
        a: "Harvard แนะนำให้บริโภคผักหลากหลายชนิดและหลากสี เนื่องจากผักแต่ละสีมีสารอาหารและสารต้านอนุมูลอิสระแตกต่างกัน โดยเฉพาะผักใบเขียวและผักสีเข้ม"
      },
      {
        q: "ผักส่งผลต่อสุขภาพอย่างไร?",
        a: "ช่วยลดความเสี่ยงโรคหัวใจและหลอดเลือด ควบคุมน้ำหนัก ส่งเสริมสุขภาพลำไส้ และลดการอักเสบเรื้อรัง"
      },
      {
        q: "ตัวอย่างผักที่แนะนำมีอะไรบ้าง?",
        a: "ผักใบเขียว เช่น คะน้า ผักโขม, บรอกโคลี, แครอท และฟักทอง"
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

export default Vegetable;
