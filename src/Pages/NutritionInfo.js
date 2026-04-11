import React from "react";
import { Link } from "react-router-dom";
import "../Style/NutritionInfo.css";

const NutritionInfo = () => {
  const groups = [
    {
      id: 1,
      title: "หมู่ 1 โปรตีน",
      icon: "🥩",
      path: "protein",
    },
    {
      id: 2,
      title: "หมู่ 2 คาร์โบไฮเดรต",
      icon: "🍞",
      path: "carbohydrate",
    },
    {
      id: 3,
      title: "หมู่ 3 ผัก",
      icon: "🥬",
      path: "vegetable",
    },
    {
      id: 4,
      title: "หมู่ 4 ผลไม้",
      icon: "🍉",
      path: "fruit",
    },
    {
      id: 5,
      title: "หมู่ 5 ไขมัน",
      icon: "🧀",
      path: "fat",
    },
  ];

  const tips = [
    {
      title: "รู้หรือไม่?",
      text: "คาร์โบไฮเดรตไม่ได้หมายถึงแค่แป้ง แต่รวมถึงน้ำตาลและใยอาหารด้วย ผลไม้จึงจัดเป็นแหล่งคาร์โบไฮเดรตจากน้ำตาลธรรมชาติและใยอาหาร",
    },
    {
      title: "ผักก็มีคาร์โบไฮเดรต",
      text: "ผักมีคาร์โบไฮเดรตเช่นกัน แต่เป็นชนิดที่ย่อยช้า ช่วยให้อิ่มนานและดีต่อระบบขับถ่าย",
    },
    {
      title: "โปรตีนไม่ได้มีแค่เนื้อสัตว์",
      text: "ไข่ ถั่ว เต้าหู้ และปลา เป็นแหล่งโปรตีนที่ช่วยซ่อมแซมและเสริมสร้างร่างกาย",
    },
    {
      title: "ไขมันไม่ใช่ผู้ร้ายเสมอไป",
      text: "ไขมันดีจากปลา ถั่ว และอะโวคาโด มีส่วนช่วยบำรุงหัวใจและสมอง ควรเลือกกินให้เหมาะสม และหลีกเลี่ยงไขมันจากของทอด",
    },
  ];

  return (
    <div className="myplate-page">
      <h1 className="myplate-title">อาหาร 5 หมู่</h1>
      <p className="myplate-subtitle">คลิกเพื่อเรียนรู้เกี่ยวกับหมู่อาหาร</p>

      {/* ===== การ์ดอาหาร 5 หมู่ (คลิกได้) ===== */}
      <div className="myplate-grid">
        {groups.map((item) => (
          <Link
            key={item.id}
            to={`/nutrition/${item.path}`}
            className="myplate-card link-card"
          >
            <div className="myplate-icon">
              <span>{item.icon}</span>
            </div>
            <div className="myplate-text">{item.title}</div>
          </Link>
        ))}
      </div>

      {/* ===== เกร็ดความรู้โภชนาการ ===== */}
      <div className="nutrition-info-list">
        <h2 className="info-title">✅ เกร็ดความรู้โภชนาการ</h2>

        {tips.map((tip, index) => (
          <div key={index} className="info-item">
            <h3>
              <span className="info-icon">{tip.icon}</span>
              {tip.title}
            </h3>
            <p>{tip.text}</p>

            {index !== tips.length - 1 && (
              <div className="info-divider"></div>
            )}
          </div>
        ))}

        <p className="info-note">
          * อ้างอิง: Harvard T.H. Chan School of Public Health
        </p>
      </div>
    </div>
  );
};

export default NutritionInfo;
