import React from "react";
import "../Style/faq.css";

const FAQ3 = () => {
  const faqData = {
    title: "ผลการวิเคราะห์โภชนาการ",
    subtitle: "ข้อมูลโภชนาการที่ได้จากระบบ AI",
    items: [
      {
        q: "ระบบแสดงข้อมูลโภชนาการอะไรบ้าง?",
        a: "ระบบจะแสดงข้อมูลสารอาหารหลัก เช่น โปรตีน ไขมัน คาร์โบไฮเดรต รวมถึงใยอาหาร และแร่ธาตุบางชนิด เพื่อใช้เป็นข้อมูลประกอบการตัดสินใจ"
      },
      {
        q: "ข้อมูลโภชนาการแม่นยำแค่ไหน?",
        a: "ผลลัพธ์เป็นการประเมินโดย AI จากภาพอาหาร จึงอาจมีความคลาดเคลื่อนเล็กน้อย เหมาะสำหรับใช้เป็นแนวทางเบื้องต้นเท่านั้น"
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
    </div>
  );
};

export default FAQ3;
