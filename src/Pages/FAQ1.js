import React from "react";
import "../Style/faq.css";

const FAQ1 = () => {
  const faqData = {
    title: "การใช้งานระบบ",
    subtitle: "คำถามที่พบบ่อยเกี่ยวกับการเริ่มต้นใช้งาน FOOD5CHECK",
    items: [
      {
        q: "FOOD5CHECK คืออะไร?",
        a: "FOOD5CHECK เป็นระบบที่ใช้เทคโนโลยี AI ในการวิเคราะห์โภชนาการจากภาพอาหาร โดยช่วยประเมินสารอาหารเบื้องต้นและแนะนำแนวทางการรับประทานอาหารให้เหมาะสม"
      },
      {
        q: "ต้องสมัครสมาชิกหรือไม่?",
        a: "ผู้ใช้สามารถใช้งานฟีเจอร์พื้นฐานได้โดยไม่ต้องสมัครสมาชิก แต่การสมัครจะช่วยให้สามารถบันทึกประวัติและใช้งานฟีเจอร์เพิ่มเติมได้"
      },
      {
        q: "รองรับอุปกรณ์อะไรบ้าง?",
        a: "ระบบสามารถใช้งานได้ผ่านเว็บเบราว์เซอร์ รองรับทั้งโทรศัพท์มือถือ แท็บเล็ต และคอมพิวเตอร์โดยไม่ต้องติดตั้งแอปพลิเคชันเพิ่มเติม"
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

export default FAQ1;
