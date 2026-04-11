import React from "react";
import "../Style/faq.css";

const FAQ2 = () => {
  const faqData = {
    title: "การอัปโหลดและวิเคราะห์อาหาร",
    subtitle: "คำถามเกี่ยวกับการใช้งานฟีเจอร์วิเคราะห์อาหาร",
    items: [
      {
        q: "อัปโหลดรูปอาหารอย่างไร?",
        a: "กดปุ่มอัปโหลดบนหน้าเว็บไซต์ จากนั้นเลือกรูปภาพอาหารจากอุปกรณ์ของคุณ ระบบจะเริ่มประมวลผลโดยอัตโนมัติ"
      },
      {
        q: "รองรับไฟล์ประเภทใดบ้าง?",
        a: "ระบบรองรับไฟล์ภาพประเภท JPG และ PNG โดยแนะนำให้ใช้ภาพที่มีความคมชัดเพื่อให้ได้ผลลัพธ์ที่แม่นยำยิ่งขึ้น"
      },
      {
        q: "ควรถ่ายรูปอาหารแบบไหน?",
        a: "ควรถ่ายภาพให้เห็นอาหารชัดเจน มีแสงสว่างเพียงพอ และหลีกเลี่ยงภาพที่เบลอหรือมีวัตถุอื่นบดบังอาหาร"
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

export default FAQ2;
