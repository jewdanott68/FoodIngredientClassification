import React from "react";
import "../Style/faq.css";

const FAQ4 = () => {
  const faqData = {
    title: "ความเป็นส่วนตัวและความปลอดภัย",
    subtitle: "การจัดการข้อมูลและความเป็นส่วนตัวของผู้ใช้",
    items: [
      {
        q: "รูปอาหารถูกเก็บไว้หรือไม่?",
        a: "ระบบจะใช้รูปภาพเพื่อการวิเคราะห์เท่านั้น และไม่มีการนำไปใช้ในวัตถุประสงค์อื่นโดยไม่ได้รับอนุญาต"
      },
      {
        q: "ข้อมูลส่วนตัวปลอดภัยหรือไม่?",
        a: "ระบบมีการออกแบบให้คำนึงถึงความปลอดภัยของข้อมูลผู้ใช้ โดยไม่มีการเปิดเผยข้อมูลส่วนบุคคลต่อบุคคลภายนอก"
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

export default FAQ4;
