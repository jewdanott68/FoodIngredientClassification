import React from "react";
import { useNavigate } from "react-router-dom";
import "../Style/Nutrition.css";

const Carbohydrate = () => {
  const navigate = useNavigate();

  const faqData = {
    title: "🍞 หมู่ 2 คาร์โบไฮเดรต (Carbohydrates)",
    subtitle: "ความรู้ด้านโภชนาการเกี่ยวกับคาร์โบไฮเดรต (อ้างอิง Harvard T.H. Chan)",
    items: [
      {
        q: "คาร์โบไฮเดรตคืออะไร และมีบทบาทอย่างไร?",
        a: "คาร์โบไฮเดรตเป็นแหล่งพลังงานหลักของร่างกาย โดยเฉพาะสมองและระบบประสาท คาร์โบไฮเดรตถูกย่อยเป็นกลูโคส ซึ่งมีผลโดยตรงต่อระดับน้ำตาลในเลือด อินซูลิน และการเผาผลาญพลังงาน"
      },
      {
        q: "Harvard มองคาร์โบไฮเดรตอย่างไร?",
        a: "Harvard ชี้ว่าคาร์โบไฮเดรตไม่ใช่ “ดีหรือเลว” โดยตัวมันเอง แต่ขึ้นอยู่กับระดับการขัดสีและปริมาณใยอาหาร คาร์โบไฮเดรตเชิงซ้อนและไม่ขัดสีช่วยลดการพุ่งของน้ำตาลในเลือดและลดความเสี่ยงโรคเบาหวาน"
      },
      {
        q: "คาร์โบไฮเดรตส่งผลต่อสุขภาพอย่างไร?",
        a: "เป็นพลังงานหลักสำหรับกิจกรรมประจำวัน ส่งผลต่อการควบคุมระดับน้ำตาลในเลือด ใยอาหารช่วยระบบขับถ่ายและสุขภาพลำไส้ ขณะที่คาร์โบไฮเดรตคุณภาพต่ำเพิ่มความเสี่ยงโรคเรื้อรัง"
      },
      {
        q: "ตัวอย่างแหล่งคาร์โบไฮเดรตที่แนะนำมีอะไรบ้าง?",
        a: "ข้าวกล้อง, ธัญพืชไม่ขัดสี, ขนมปังโฮลวีต และพืชตระกูลถั่ว"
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

export default Carbohydrate;
