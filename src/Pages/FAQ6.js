import React from "react";
import "../Style/faq.css";

const FAQ6 = () => {
  const faqData = {
    title: "คำถามทั่วไป",
    subtitle: "ข้อมูลทั่วไปเกี่ยวกับ FOOD5CHECK",
    items: [
  {
    q: "FOOD5CHECK ใช้งานฟรีหรือไม่?",
    a: "ผู้ใช้สามารถใช้งานฟีเจอร์หลักของระบบได้ฟรี โดยอาจมีฟีเจอร์เพิ่มเติมในอนาคต"
  },
  {
    q: "เหมาะกับใครบ้าง?",
    a: "เหมาะสำหรับผู้ที่ต้องการดูแลสุขภาพด้านโภชนาการ ผู้ที่ควบคุมอาหาร หรือผู้ที่ต้องการทราบข้อมูลสารอาหารเบื้องต้นจากอาหารที่รับประทาน"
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

export default FAQ6;
