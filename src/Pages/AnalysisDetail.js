import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "../Style/Analyze.css";
import { translate } from "./translate";

const AnalysisDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [detail, setDetail] = useState(null);
  const [loading, setLoading] = useState(true);

  // ⭐ state เปิด/ปิดสารอาหาร
  const [expandedIndexes, setExpandedIndexes] = useState([]);

  const API_URL = "http://127.0.0.1:8000";

  /* =====================
     Nutrient label map
  ===================== */
  const nutrientLabelMap = {
    energy: "พลังงาน (kcal)",
    protein: "โปรตีน (g)",
    fat: "ไขมัน (g)",
    carbohydrate: "คาร์โบไฮเดรต (g)",
    fiber: "ใยอาหาร (g)",
    sugar: "น้ำตาล (g)",
    vitamin_a: "วิตามินเอ (µg)",
    vitamin_c: "วิตามินซี (mg)"
  };

  /* =====================
     Filter nutrients
  ===================== */
  const filterNutrientsByGroup = (groups = [], nutrients = {}) => {
    const groupText = groups.join(" ");

    if (groupText.includes("โปรตีน")) return ["protein"];
    if (groupText.includes("คาร์โบไฮเดรต")) return ["carbohydrate"];
    if (groupText.includes("ไขมัน")) return ["fat"];

    if (groupText.includes("ผลไม้")) {
      return Object.keys(nutrients).filter(
        k => k === "fiber" || k === "sugar" || k.startsWith("vitamin")
      );
    }

    return Object.keys(nutrients).filter(
      k => k === "fiber" || k.startsWith("vitamin")
    );
  };

  /* =====================
     Remove duplicate ingredients
  ===================== */
  const getUniqueIngredients = (items = []) => {
    const map = new Map();
    items.forEach(item => {
      if (!item?.ingredient) return;
      const key = item.ingredient.toLowerCase().trim();
      if (!map.has(key)) map.set(key, item);
    });
    return Array.from(map.values());
  };

  /* =====================
     Fetch detail
  ===================== */
  useEffect(() => {
    axios
      .get(`${API_URL}/analysis/detail/${id}`)
      .then(res => {
        setDetail(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("โหลดรายละเอียดไม่สำเร็จ", err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="analyze-container">
        <h2>กำลังโหลด...</h2>
      </div>
    );
  }

  if (!detail) {
    return (
      <div className="analyze-container">
        <h2>ไม่พบข้อมูลการวิเคราะห์</h2>
        <button className="btn-main" onClick={() => navigate("/history")}>
          ← กลับไปหน้าประวัติ
        </button>
      </div>
    );
  }

  const ingredientItems =
    detail.result?.nutrition?.ingredient_items || [];

  const uniqueItems = getUniqueIngredients(ingredientItems);

  return (
    <div className="analyze-container">
      <h1 className="analyze-title">รายละเอียดผลการวิเคราะห์</h1>
      <p className="analyze-description">
        การวิเคราะห์ครั้งที่ {detail.id} | วันที่ {detail.date}
      </p>


      {/* ⭐ เพิ่มส่วนแสดงประเภทอาหาร */}
      {detail.food_type && (
        <div className="food-type-container">
          <label className="food-type-label">ประเภทอาหาร</label>

          <select
            className="food-type-select"
            value={detail.food_type}
            disabled
          >
            <option>{translate(detail.food_type)}</option>
          </select>
        </div>
      )}

      <div className="image-frame">
        <img src={detail.image_url} alt="food" className="preview-img" />
      </div>


      <div className="result-section">
        <h2>ผลการวิเคราะห์</h2>

        {/* ⭐ ปุ่มย่อ / ขยายรายละเอียดทั้งหมด */}
        {expandedIndexes.length > 0 && (
          <div style={{ width: "45%", margin: "0 auto" }}>
            <div
              style={{
                width: "fit-content",
                marginLeft: "auto",
                marginBottom: "16px",
                padding: "6px 14px",
                background: "#f5f8f3",
                borderRadius: "999px",
                border: "1px dashed #d9e2d5",
                color: "#2f6f3e",
                fontSize: "14px",
                fontWeight: 500
              }}
            >
              <button
                className="toggle-btn"
                onClick={() => setExpandedIndexes([])}
              >
                ย่อรายละเอียดทั้งหมด
              </button>
            </div>
          </div>
        )}

        <table className="result-table">
          <thead>
            <tr>
              <th>ส่วนประกอบ</th>
              <th>หมวดหมู่</th>
              <th>สารอาหาร</th>
            </tr>
          </thead>

          <tbody>
            {uniqueItems.length === 0 ? (
              <tr>
                <td colSpan="3" style={{ textAlign: "center" }}>
                  ไม่พบข้อมูลวัตถุดิบ
                </td>
              </tr>
            ) : (
              uniqueItems.map((item, idx) => {
                const nutrients = item.nutrients || {};
                const showKeys = filterNutrientsByGroup(
                  item.groups || [],
                  nutrients
                );

                return (
                  <tr key={idx}>
                    <td>{translate(item.ingredient)}</td>

                    <td>
                      {item.groups?.map(g => translate(g)).join(", ") || "-"}
                    </td>

                    <td>
                      <div style={{ position: "relative" }}>
                        <div className="nutrition-summary">
                          <span className="highlight">
                            {showKeys.length > 0
                              ? showKeys
                                .map(k =>
                                  nutrientLabelMap[k]?.split(" ")[0]
                                )
                                .join(", ")
                              : "-"}
                          </span>

                          <button
                            className="toggle-btn"
                            onClick={() => {
                              setExpandedIndexes(prev =>
                                prev.includes(idx)
                                  ? prev.filter(i => i !== idx)
                                  : [...prev, idx]
                              );
                            }}
                          >
                            {expandedIndexes.includes(idx) ? "❌" : "ℹ️"}
                          </button>
                        </div>

                        <div
                          className={`nutrition-detail ${expandedIndexes.includes(idx) ? "open" : ""
                            }`}
                        >
                          <p>ข้อมูลโภชนาการ (ต่อ 100 กรัม)</p>
                          <ul>
                            {showKeys.map(key => (
                              <li key={key}>
                                {nutrientLabelMap[key]}:{" "}
                                {Number(nutrients[key]).toFixed(1)}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {detail.summary && (
        <div className="summary-section">
          <h2>🧠 วิเคราะห์พฤติกรรมการกิน</h2>
          <p className="summary-text">{detail.summary}</p>
          <small>
            * ข้อมูลนี้เป็นคำแนะนำจาก AI ไม่ใช่คำแนะนำทางการแพทย์
          </small>
        </div>
      )}

      <button className="btn-main" onClick={() => navigate("/history")}>
        กลับไปหน้าประวัติ
      </button>
    </div>
  );
};

export default AnalysisDetail;