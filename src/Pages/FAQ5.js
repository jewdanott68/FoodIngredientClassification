import React from "react";
import "../Style/faq.css";

const FAQ5 = () => {
  const faqData = {
    title: "ปัญหาการใช้งาน",
    subtitle: "แนวทางแก้ไขปัญหาที่พบบ่อย",
    items: [
      {
        q: "อัปโหลดรูปไม่ได้ ต้องทำอย่างไร?",
        a: "โปรดตรวจสอบการเชื่อมต่ออินเทอร์เน็ต ขนาดไฟล์ และประเภทไฟล์ หากยังไม่สามารถใช้งานได้ แนะนำให้ลองใหม่อีกครั้ง"
      },
      {
        q: "ระบบช้าหรือค้าง?",
        a: "อาจเกิดจากความเร็วอินเทอร์เน็ตหรือจำนวนผู้ใช้งานในขณะนั้น แนะนำให้รีเฟรชหน้าเว็บหรือทดลองใหม่ภายหลัง"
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

export default FAQ5;
